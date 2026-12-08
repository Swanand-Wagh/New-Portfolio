import PageSeo from '@/common/components/elements/PageSeo';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import { PROJECTSLIST } from '@/common/constant/projects';
import Projects from '@/modules/projects';

export default function ProjectsPage() {
  const description =
    'Products, research, and experiments I’ve built on my own and with teams.';
  return (
    <>
      <PageSeo path='/projects' title='Projects' description={description} />
      <Container>
        <PageHeading title='Projects' description={description} />
        <Projects projects={PROJECTSLIST.projects} />
      </Container>
    </>
  );
}
