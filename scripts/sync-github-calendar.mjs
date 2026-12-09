import { execFileSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { isDeepStrictEqual } from 'node:util';
import { parseContributionCalendar } from '../src/services/github-calendar.ts';

const profile = 'https://github.com/users/Swanand-Wagh/contributions';
const file = 'src/data/github-calendar.json';
const endpoint = `repos/Swanand-Wagh/New-Portfolio/contents/${file}`;

function appleScript(source, ...args) {
  return execFileSync('/usr/bin/osascript', ['-e', source, ...args], {
    encoding: 'utf8',
    maxBuffer: 2_000_000,
    timeout: 15_000,
  }).trim();
}

// This function runs in the owner's existing Brave session. Only the aggregate
// calendar is returned. The browser keeps control of authentication.
function readCalendar() {
  if (document.readyState !== 'complete') return '';
  const graph = document.querySelector('[data-graph-url]');
  const heading = document.getElementById(
    'js-contribution-activity-description',
  );
  if (!graph || !heading) return '';
  const table = graph.querySelector('table');
  const viewer = JSON.parse(
    table?.getAttribute('data-hydro-click') || '{}',
  ).payload;
  if (!viewer?.user_id || viewer.user_id !== viewer.profile_user_id)
    return 'SIGNED_OUT';
  return heading.outerHTML + graph.outerHTML;
}

async function capture() {
  const [windowId, tabId] = appleScript(
    `on run argv
      tell application "Brave Browser"
        if exists (first window whose mode is "normal") then
          set w to first window whose mode is "normal"
          set previousIndex to active tab index of w
          set t to make new tab at end of tabs of w with properties {URL:item 1 of argv}
          if (id of active tab of w) is (id of t) then set active tab index of w to previousIndex
        else
          set w to make new window
          set t to active tab of w
          set URL of t to item 1 of argv
        end if
        return (id of w as text) & "," & (id of t as text)
      end tell
    end run`,
    profile,
  ).split(',');
  try {
    for (let attempt = 0; attempt < 40; attempt++) {
      const html = appleScript(
        `on run argv
        tell application "Brave Browser"
          set w to window id (item 1 of argv as integer)
          set t to tab id (item 2 of argv as integer) of w
          if URL of t is not item 3 of argv then return ""
          return execute t javascript (item 4 of argv)
        end tell
      end run`,
        windowId,
        tabId,
        profile,
        `(${readCalendar.toString()})()`,
      );
      if (html === 'SIGNED_OUT')
        throw new Error(
          'Sign in to Brave as Swanand-Wagh before refreshing the calendar.',
        );
      if (html) {
        const calendar = parseContributionCalendar(html);
        const days = calendar.weeks.flatMap((week) => week.contributionDays);
        if (days.length < 365 || days.length > 372)
          throw new Error('Expected a full year of profile activity.');
        return { asOf: days.at(-1).date, ...calendar };
      }
      await delay(400);
    }
    throw new Error('The GitHub profile calendar did not load.');
  } finally {
    appleScript(
      `on run argv
      tell application "Brave Browser"
        if exists window id (item 1 of argv as integer) then
          set w to window id (item 1 of argv as integer)
          if exists tab id (item 2 of argv as integer) of w then
            set t to tab id (item 2 of argv as integer) of w
            if URL of t is item 3 of argv then close t
          end if
        end if
      end tell
    end run`,
      windowId,
      tabId,
      profile,
    );
  }
}

function github(...args) {
  return JSON.parse(
    execFileSync('gh', ['api', ...args], {
      encoding: 'utf8',
      maxBuffer: 2_000_000,
    }),
  );
}

async function verifyDeployment(snapshot) {
  const url = 'https://www.swanandwagh.me/api/github?type=personal';
  const deadline = Date.now() + 5 * 60_000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(10_000),
      });
      if (response.ok) {
        const body = await response.json();
        if (
          isDeepStrictEqual(
            body.contributionsCollection?.contributionCalendar,
            snapshot,
          )
        ) {
          console.log('Verified every count and level on the live portfolio.');
          return;
        }
      }
    } catch {
      // A deployment may still be switching over. Retry until the deadline.
    }
    await delay(6000);
  }
  throw new Error(
    'The public portfolio has not served the captured calendar within five minutes.',
  );
}

const publish = process.argv[2] === '--publish';
if (process.argv.length > (publish ? 3 : 2))
  throw new Error('Usage: node scripts/sync-github-calendar.mjs [--publish]');
const snapshot = await capture();
// Keep each week together so a refresh has a readable diff.
const { weeks, ...metadata } = snapshot;
const json = [
  JSON.stringify(metadata, null, 2).slice(0, -2) + ',',
  '  "weeks": [',
  weeks.map((week) => '    ' + JSON.stringify(week)).join(',\n'),
  '  ]',
  '}',
  '',
].join('\n');

if (!publish) {
  process.stdout.write(json);
} else {
  const existing = github(endpoint + '?ref=main');
  const prior = JSON.parse(Buffer.from(existing.content, 'base64').toString());
  if (prior.asOf > snapshot.asOf)
    throw new Error('A more recent calendar has already been published.');
  if (isDeepStrictEqual(prior, snapshot)) {
    console.log(
      `Calendar already matches GitHub (${snapshot.totalContributions} contributions through ${snapshot.asOf}).`,
    );
  } else {
    // The SHA prevents concurrent updates from overwriting a newer snapshot.
    // An unlinked author keeps this housekeeping commit out of the heatmap.
    const body = {
      branch: 'main',
      sha: existing.sha,
      author: {
        name: 'Portfolio calendar sync',
        email: 'calendar-sync@portfolio.invalid',
      },
      message: `chore: refresh GitHub activity through ${snapshot.asOf}`,
      content: Buffer.from(json).toString('base64'),
    };
    const response = execFileSync(
      'gh',
      ['api', '--method', 'PUT', endpoint, '--input', '-'],
      { input: JSON.stringify(body), encoding: 'utf8' },
    );
    console.log(
      `Updated ${file} in ${JSON.parse(response).commit.sha} with ${snapshot.totalContributions} contributions.`,
    );
  }
  await verifyDeployment(snapshot);
}
