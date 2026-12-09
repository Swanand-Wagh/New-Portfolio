import type { CSSProperties } from 'react';

interface ContributionDay {
  contributionCount: number;
  date: string;
  color: string;
  level?: number;
}

interface ContributionWeek {
  contributionDays: ContributionDay[];
  firstDay: string;
}

interface ContributionMonth {
  showLabel?: boolean;
  name: string;
  totalWeeks: number;
  firstDay: string;
}

interface ContributionCalendarProps {
  data: {
    asOf?: string;
    weeks: ContributionWeek[];
    months: ContributionMonth[];
    colors: string[];
  };
}

// Keep GitHub's four activity shades. Empty days get an outline on the dark page.
const LEVELS = [
  'calendar-empty bg-[#eff2f5]',
  'bg-[#aceebb] dark:bg-[#033a16]',
  'bg-[#4ac26b] dark:bg-[#196c2e]',
  'bg-[#2da44e] dark:bg-[#2ea043]',
  'bg-[#116329] dark:bg-[#56d364]',
];

export const getLevel = (
  day: Pick<ContributionDay, 'color' | 'contributionCount' | 'level'>,
  colors: string[] | undefined,
): number => {
  if (day.level !== undefined) return day.level;
  // Cached responses from the previous API only carried colors.
  const index = colors?.indexOf(day.color) ?? -1;
  if (index >= 0) return index + 1;
  if (day.contributionCount === 0) return 0;
  // Only reachable if `colors`/`color` are absent from the response.
  return Math.min(Math.ceil(day.contributionCount / 3), LEVELS.length - 1);
};

const ContributionCalendar = ({ data }: ContributionCalendarProps) => {
  const { weeks, months, colors } = data || {};

  if (!weeks?.length) {
    return (
      <p className='text-sm text-neutral-500'>
        No contribution data available.
      </p>
    );
  }

  // Wrap at the month boundary closest to midyear so phone labels stay with their weeks.
  const midpoint = weeks.length / 2;
  const firstOfMonth = (index: number) =>
    index === 0 ||
    weeks[index].firstDay.slice(0, 7) !== weeks[index - 1].firstDay.slice(0, 7);
  const split = weeks.reduce(
    (nearest, _, index) =>
      firstOfMonth(index) &&
      Math.abs(index - midpoint) < Math.abs(nearest - midpoint)
        ? index
        : nearest,
    0,
  );
  const bands = split ? [weeks.slice(0, split), weeks.slice(split)] : [weeks];
  const monthNames = new Map(
    months
      ?.filter((month) => month.showLabel !== false)
      .map((month) => [month.firstDay.slice(0, 7), month.name.slice(0, 3)]),
  );

  return (
    <div className='space-y-2'>
      <div
        className='calendar-chart'
        role='group'
        aria-label='Daily GitHub contributions'
        style={
          {
            '--year-weeks': weeks.length,
            '--band-weeks': Math.max(...bands.map((band) => band.length)),
          } as CSSProperties
        }
      >
        {bands.map((band) => (
          <div className='calendar-band' key={band[0].firstDay}>
            {band.map((week, index) => {
              const month = week.firstDay.slice(0, 7);
              const startsMonth =
                index === 0 || month !== band[index - 1].firstDay.slice(0, 7);
              return (
                <div className='calendar-week' key={week.firstDay}>
                  <span className='calendar-month'>
                    {startsMonth && monthNames.get(month)}
                  </span>
                  <div className='calendar-days'>
                    {week.contributionDays.map((day, i) => (
                      <div
                        key={day.date}
                        data-level={day.level}
                        className={`calendar-day ${LEVELS[getLevel(day, colors)]}`}
                        style={
                          i === 0
                            ? {
                                gridRowStart:
                                  new Date(day.date).getUTCDay() + 1,
                              }
                            : undefined
                        }
                        title={`${day.date}: ${day.contributionCount} contributions`}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className='flex items-center gap-2 text-[10px] text-[var(--muted)]'>
        <span>Less</span>
        {LEVELS.map((cls, i) => (
          <div key={i} className={`h-[10px] w-[10px] rounded-[2px] ${cls}`} />
        ))}
        <span>More</span>
        {data.asOf && (
          <time className='ml-auto' dateTime={data.asOf}>
            As of{' '}
            {new Intl.DateTimeFormat('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              timeZone: 'UTC',
            }).format(new Date(data.asOf))}
          </time>
        )}
      </div>
    </div>
  );
};

export default ContributionCalendar;
