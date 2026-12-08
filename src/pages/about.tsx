import { NextPage } from 'next';
import PageSeo from '@/common/components/elements/PageSeo';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import About from '@/modules/about';

const PAGE_TITLE = 'About me';
const PAGE_DESCRIPTION =
  'From starting a company with friends in Pune to building voice agents in San Francisco.';

const AboutPage: NextPage = () => {
  return (
    <>
      <PageSeo
        path='/about'
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
      />
      <Container>
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />
        <About />
      </Container>
    </>
  );
};

export default AboutPage;
