/** @jest-environment node */
import { parseContributionCalendar } from './github-calendar';

const profile = `
  <h2 id="js-contribution-activity-description">1,201 contributions in the last year</h2>
  <div data-graph-url="/users/example/contributions" data-from="2026-01-31 00:00:00 UTC" data-to="2026-02-02 23:59:59 UTC">
    <table>
    <thead><tr><td class="ContributionCalendar-label" colspan="1">Jan</td></tr></thead><tbody>
      <tr><td id="sun" data-date="2026-02-01" data-level="4"></td></tr>
      <tr><td id="mon" data-date="2026-02-02" data-level="1"></td></tr>
      <tr><td id="sat" data-date="2026-01-31" data-level="0"></td></tr>
    </tbody></table>
    <tool-tip for="mon">1 contribution on February 2nd.</tool-tip>
    <tool-tip for="sat">No contributions on January 31st.</tool-tip>
    <tool-tip for="sun">1,200 contributions on February 1st.</tool-tip>
  </div>`;

it('joins counts and profile shade levels by cell ID and orders dates into Sunday weeks', () => {
  const { weeks, months, totalContributions, colors } =
    parseContributionCalendar(profile);
  expect(totalContributions).toBe(1201);
  expect(weeks.map(({ firstDay }) => firstDay)).toEqual([
    '2026-01-25',
    '2026-02-01',
  ]);
  expect(weeks.flatMap((w) => w.contributionDays)).toEqual([
    { date: '2026-01-31', level: 0, color: '#eff2f5', contributionCount: 0 },
    { date: '2026-02-01', level: 4, color: colors[3], contributionCount: 1200 },
    { date: '2026-02-02', level: 1, color: colors[0], contributionCount: 1 },
  ]);
  expect(months.map((month) => month.name)).toEqual(['Jan', 'Feb']);
  expect(months.map((month) => month.showLabel)).toEqual([true, false]);
});

it.each([
  ['missing tooltip', profile.replace('for="sat"', 'for="another-day"')],
  [
    'missing date, including when it had zero contributions',
    profile.replace(/<td id="sat"[^>]*><\/td>/, ''),
  ],
  ['unknown level', profile.replace('data-level="4"', 'data-level="7"')],
  [
    'duplicate date',
    profile.replace('data-date="2026-02-01"', 'data-date="2026-02-02"'),
  ],
  [
    'incorrect total',
    profile.replace('1,201 contributions', '201 contributions'),
  ],
  ['missing page', '<html>Unavailable</html>'],
])('rejects a %s instead of publishing partial activity', (_, html) => {
  expect(() => parseContributionCalendar(html)).toThrow();
});
