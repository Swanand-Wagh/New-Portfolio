import { GetStaticPaths, GetStaticProps } from 'next';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import PageSeo from '@/common/components/elements/PageSeo';
import {
  aboutPath,
  AboutSection,
  aboutSections,
} from '@/common/constant/about-sections';
import About from '@/modules/about';

const intro =
  'From starting a company with friends in Pune to building voice agents in San Francisco.';
const metadata: Record<AboutSection, [string, string]> = {
  intro: ['About me', intro],
  resume: [
    'Résumé',
    'My engineering résumé, including the companies and products I’ve worked on.',
  ],
  career: [
    'Career',
    'My work experience, from building startups in Pune to building voice agents at Stuut.',
  ],
  education: ['Education', 'My education in computer science and engineering.'],
};

export default function AboutPage({ section }: { section: AboutSection }) {
  const [title, description] = metadata[section];
  return (
    <>
      <PageSeo
        path={aboutPath(section)}
        title={title}
        description={description}
      />
      <Container>
        <PageHeading title='About me' description={intro} />
        <About section={section} />
      </Container>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: aboutSections.map(aboutPath),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{
  section: AboutSection;
}> = async ({ params }) => {
  const segments = params?.section;
  const selected = Array.isArray(segments) ? segments[0] : undefined;
  const section = aboutSections.find((name) => name === selected) || 'intro';
  return { props: { section } };
};
