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
        {isLoading || contributionCalendar ? (
          <div className='space-y-4' aria-busy={isLoading}>
            <ContributionOverview data={contributionCalendar} />
            {contributionCalendar ? (
              <ContributionCalendar data={contributionCalendar} />
            ) : (
              <div className='calendar-placeholder' aria-hidden='true'>
                <i />
                <i />
              </div>
            )}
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

export default Dashboard;
