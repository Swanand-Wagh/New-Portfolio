interface ContributionOverviewProps {
  data?: {
    totalContributions: number;
    weeks: {
      contributionDays: {
        contributionCount: number;
        date: string;
      }[];
    }[];
  };
}

const ContributionOverview = ({ data }: ContributionOverviewProps) => {
  const totalContributions = data?.totalContributions || 0;

  const allDays = data?.weeks?.flatMap((week) => week.contributionDays) || [];

  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  const y = startOfWeek.getFullYear();
  const m = String(startOfWeek.getMonth() + 1).padStart(2, '0');
  const d = String(startOfWeek.getDate()).padStart(2, '0');
  const startOfWeekStr = `${y}-${m}-${d}`;

  const thisWeekContributions = allDays
    .filter((day) => day.date >= startOfWeekStr)
    .reduce((sum, day) => sum + day.contributionCount, 0);

  const bestDay = allDays.reduce(
    (best, day) =>
      day.contributionCount > best.count
        ? { count: day.contributionCount }
        : best,
    { count: 0 },
  );

  const totalDays = allDays.length || 1;
  const average = Math.round(totalContributions / totalDays);

  const stats = [
    { label: 'Total', value: totalContributions },
    { label: 'This Week', value: thisWeekContributions },
    { label: 'Best Day', value: bestDay.count },
    { label: 'Average', value: average, suffix: '/ day' },
  ];

  return (
    <dl className='activity-stats'>
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt>{stat.label}</dt>
          <dd>
            {data ? stat.value.toLocaleString('en-US') : '…'}
            {stat.suffix && <small>{stat.suffix}</small>}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default ContributionOverview;
