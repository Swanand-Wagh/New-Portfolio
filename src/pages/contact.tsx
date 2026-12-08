import { NextPage } from 'next';
import PageSeo from '@/common/components/elements/PageSeo';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import Contact from '@/modules/contact';

const PAGE_TITLE = 'Get in touch';
const PAGE_DESCRIPTION =
  'Have something you want to build together? I’d love to hear from you.';

const ContactPage: NextPage = () => {
  return (
    <>
      <PageSeo
        path='/contact'
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
      />
      <Container>
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />
        <Contact />
      </Container>
    </>
  );
};

export default ContactPage;
