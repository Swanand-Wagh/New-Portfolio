import { NextSeo } from 'next-seo';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import { PROJECTSLIST } from '@/common/constant/projects';
import Projects from '@/modules/projects';

export default function ProjectsPage() {
  const description =
    'Products, research, and experiments I’ve built on my own and with teams.';
  return (
    <>
      <NextSeo title='Work' description={description} />
      <Container>
        <PageHeading title='Work' description={description} />
        <Projects projects={PROJECTSLIST.projects} />
      </Container>
    </>
  );
}
