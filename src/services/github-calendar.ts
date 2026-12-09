import { type DefaultTreeAdapterMap, parseFragment } from 'parse5';

const CONTRIBUTION_COLORS = [
  '#eff2f5',
  '#aceebb',
  '#4ac26b',
  '#2da44e',
  '#116329',
];

type HtmlNode = DefaultTreeAdapterMap['node'];

function textContent(node: HtmlNode): string {
  if ('value' in node) return node.value;
  return 'childNodes' in node ? node.childNodes.map(textContent).join('') : '';
}

function contributionCount(label: string) {
  const count = label.trim().match(/^(No|[\d,]+)\s+contributions?\b/i)?.[1];
  if (!count) throw new Error('Missing GitHub contribution count');
  return count.toLowerCase() === 'no' ? 0 : Number(count.replace(/,/g, ''));
}

export function parseContributionCalendar(html: string) {
  const cells: { id: string; date: string; level: number }[] = [];
  const labels = new Map<string, string>();
  const labeledWeeks = new Set<number>();
  let headerWeeks = 0;
  let total: number | undefined;
  let from: string | undefined;
  let to: string | undefined;

  // The profile table is in weekday order. Its tooltips identify cells by ID.
  function visit(node: HtmlNode) {
    if ('attrs' in node) {
      const attrs = Object.fromEntries(
        node.attrs.map(({ name, value }) => [name, value]),
      );
      if (attrs.id === 'js-contribution-activity-description') {
        total = contributionCount(textContent(node));
      } else if (node.tagName === 'td' && attrs['data-date']) {
        const date = attrs['data-date'];
        if (
          !attrs.id ||
          !/^\d{4}-\d\d-\d\d$/.test(date) ||
          !/^[0-4]$/.test(attrs['data-level'])
        ) {
          throw new Error('Invalid GitHub contribution cell');
        }
        cells.push({ id: attrs.id, date, level: Number(attrs['data-level']) });
      } else if (
        node.tagName === 'td' &&
        attrs.colspan &&
        attrs.class?.split(/\s+/).includes('ContributionCalendar-label')
      ) {
        if (textContent(node).trim()) labeledWeeks.add(headerWeeks);
        headerWeeks += Number(attrs.colspan);
      } else if (node.tagName === 'tool-tip' && attrs.for) {
        labels.set(attrs.for, textContent(node));
      } else if (
        attrs['data-graph-url'] &&
        attrs['data-from'] &&
        attrs['data-to']
      ) {
        from = attrs['data-from'].slice(0, 10);
        to = attrs['data-to'].slice(0, 10);
      }
    }
    if ('childNodes' in node) node.childNodes.forEach(visit);
  }
  visit(parseFragment(html));
  cells.sort((a, b) => a.date.localeCompare(b.date));
  if (
    !cells.length ||
    total === undefined ||
    (from && cells[0].date !== from) ||
    (to && cells[cells.length - 1].date !== to)
  ) {
    throw new Error('Incomplete GitHub contribution calendar');
  }

  type Day = {
    date: string;
    level: number;
    color: string;
    contributionCount: number;
  };
  const weeks: { firstDay: string; contributionDays: Day[] }[] = [];
  const months: {
    firstDay: string;
    name: string;
    totalWeeks: number;
    showLabel: boolean;
  }[] = [];
  const monthFormat = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    timeZone: 'UTC',
  });
  let sum = 0;
  let previous: number | undefined;
  for (const { id, date, level } of cells) {
    const count = contributionCount(labels.get(id) ?? '');
    const day = new Date(date);
    const timestamp = day.getTime();
    if (
      !Number.isFinite(timestamp) ||
      day.toISOString().slice(0, 10) !== date ||
      (previous !== undefined && timestamp - previous !== 86_400_000)
    ) {
      throw new Error('Incomplete GitHub contribution day');
    }
    previous = timestamp;

    if (!weeks.length || day.getUTCDay() === 0) {
      const sunday = new Date(timestamp);
      sunday.setUTCDate(sunday.getUTCDate() - sunday.getUTCDay());
      const firstDay = sunday.toISOString().slice(0, 10);
      weeks.push({ firstDay, contributionDays: [] });
      const month = firstDay.slice(0, 7) + '-01';
      if (months[months.length - 1]?.firstDay !== month) {
        months.push({
          firstDay: month,
          name: monthFormat.format(sunday),
          totalWeeks: 0,
          showLabel: headerWeeks === 0 || labeledWeeks.has(weeks.length - 1),
        });
      }
      months[months.length - 1].totalWeeks++;
    }
    weeks[weeks.length - 1].contributionDays.push({
      date,
      level,
      color: CONTRIBUTION_COLORS[level],
      contributionCount: count,
    });
    sum += count;
  }
  if (sum !== total) throw new Error('GitHub contribution totals disagree');
  return {
    totalContributions: total,
    colors: CONTRIBUTION_COLORS.slice(1),
    weeks,
    months,
  };
}
