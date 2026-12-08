import type { CSSProperties } from 'react';

interface ContributionDay {
  contributionCount: number;
  date: string;
  color: string;
}

interface ContributionWeek {
  contributionDays: ContributionDay[];
  firstDay: string;
}

interface ContributionMonth {
  name: string;
  totalWeeks: number;
  firstDay: string;
}

interface ContributionCalendarProps {
  data: {
    weeks: ContributionWeek[];
    months: ContributionMonth[];
    colors: string[];
  };
}

// GitHub's own green palettes, so the calendar matches github.com exactly
// rather than approximating with Tailwind greens. The empty square keeps this
// site's neutral instead of GitHub's blue-slate #161b22.
const LEVELS = [
  'bg-[#ebedf0] dark:bg-[#262626]',
  'bg-[#9be9a8] dark:bg-[#0e4429]',
  'bg-[#40c463] dark:bg-[#006d32]',
  'bg-[#30a14e] dark:bg-[#26a641]',
  'bg-[#216e39] dark:bg-[#39d353]',
];

// GitHub already buckets every day relative to that year's own volume, so use
// the colour it hands back instead of re-deriving from raw counts (fixed
// thresholds flatten a normal year into one shade).
//
// `colors` holds only the FOUR non-empty shades — the empty square's colour is
// not in it — so a hit at index i is level i+1, and an empty day misses and
// falls through to 0.
export const getLevel = (
  day: Pick<ContributionDay, 'color' | 'contributionCount'>,
  colors: string[] | undefined,
): number => {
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
    months?.map((month) => [
      month.firstDay.slice(0, 7),
      month.name.slice(0, 3),
    ]),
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
      </div>
    </div>
  );
};

export default ContributionCalendar;
