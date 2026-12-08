import { NextPage } from 'next';
import PageSeo from '@/common/components/elements/PageSeo';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import Dashboard from '@/modules/dashboard';

const PAGE_TITLE = 'Activity';
const PAGE_DESCRIPTION = 'My contributions on GitHub over the past year.';

const DashboardPage: NextPage = () => {
  return (
    <>
      <PageSeo
        path='/dashboard'
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
      />
      <Container>
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />
        <Dashboard />
      </Container>
    </>
  );
};

export default DashboardPage;
