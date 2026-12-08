import { FiArrowUpRight } from 'react-icons/fi';
import useSWR from 'swr';

import { fetcher } from '@/services/fetcher';

import ContributionCalendar from './ContributionCalendar';
import ContributionOverview from './ContributionOverview';

const Dashboard = () => {
  const { data: githubData, isLoading } = useSWR(
    '/api/github?type=personal',
    fetcher,
  );

  const contributionCalendar =
    githubData?.contributionsCollection?.contributionCalendar;

  return (
    <div className='space-y-10'>
      <section className='space-y-5'>
        <header className='section-heading activity-heading'>
          <h2>
            Contribution <em>calendar</em>
          </h2>
          <a
            className='text-link'
            href='https://github.com/Swanand-Wagh'
            target='_blank'
            rel='noreferrer'
          >
            GitHub profile <FiArrowUpRight />
          </a>
        </header>
        {isLoading ? (
          <LoadingSkeleton />
        ) : contributionCalendar ? (
          <div className='space-y-4'>
            <ContributionOverview data={contributionCalendar} />
            <ContributionCalendar data={contributionCalendar} />
          </div>
        ) : (
          <div className='rounded-xl border border-dashed border-neutral-300 px-6 py-10 text-center dark:border-neutral-700'>
            <p className='text-sm text-neutral-500'>
              Unable to load GitHub contribution data.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

const LoadingSkeleton = () => (
  <div className='space-y-3'>
    <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className='h-16 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-800'
        />
      ))}
    </div>
    <div className='h-32 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-800' />
  </div>
);

export default Dashboard;
