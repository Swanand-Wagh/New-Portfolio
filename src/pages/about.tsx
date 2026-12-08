import { NextPage } from 'next';
import { NextSeo } from 'next-seo';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import About from '@/modules/about';

const PAGE_TITLE = 'About me';
const PAGE_DESCRIPTION =
  'From starting a company with friends in Pune to building voice agents in San Francisco.';

const AboutPage: NextPage = () => {
  return (
    <>
      <NextSeo title={PAGE_TITLE} description={PAGE_DESCRIPTION} />
      <Container>
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />
        <About />
      </Container>
    </>
  );
};

export default AboutPage;
