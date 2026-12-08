import { GetStaticPaths, GetStaticProps } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageSeo from '@/common/components/elements/PageSeo';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import Container from '@/common/components/elements/Container';
import { PROJECTSLIST } from '@/common/constant/projects';
import { ProjectItemProps } from '@/common/types/projects';

type StudyProject = Pick<
  ProjectItemProps,
  'title' | 'slug' | 'description' | 'stacks' | 'link_demo' | 'link_github'
> &
  Required<Pick<ProjectItemProps, 'study'>> & { cover: string };

export default function ProjectStudy({ project }: { project: StudyProject }) {
  const { title, description, cover, study, stacks, link_demo, link_github } =
    project;
  return (
    <>
      <PageSeo
        path={`/projects/${project.slug}`}
        title={title}
        description={description}
        image={study.shareImage}
        imageAlt={study.shareImage ? `${title} project preview` : undefined}
      />
      <Container>
        <Link className='text-link study-back' href='/projects'>
          <FiArrowLeft /> All projects
        </Link>
        <header className='study-header'>
          <div className='page-heading'>
            <h1>
              {title}
              <span className='ink-dot' aria-hidden>
                .
              </span>
            </h1>
            <p>{description}</p>
          </div>
          <div className='study-image'>
            <Image
              src={cover}
              fill
              priority
              sizes='(max-width: 700px) calc(100vw - 40px), (max-width: 1240px) 46vw, 540px'
              alt=''
            />
          </div>
        </header>
        <div className='study-body'>
          <aside>
            <div className='meta'>My role</div>
            <p>{study.role}</p>
            <div className='meta'>Focus</div>
            <p>{stacks.join(' · ')}</p>
            {link_demo && (
              <a
                className='text-link'
                href={link_demo}
                target='_blank'
                rel='noreferrer'
              >
                Visit website <FiArrowUpRight />
              </a>
            )}
            {link_github && link_github !== '#' && (
              <a
                className='text-link'
                href={link_github}
                target='_blank'
                rel='noreferrer'
              >
                Source on GitHub <FiArrowUpRight />
              </a>
            )}
          </aside>
          <div className='study-text'>
            {study.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
              </section>
            ))}
            {study.essay && (
              <Link className='text-link' href={study.essay.href}>
                Read “{study.essay.title}” <FiArrowRight />
              </Link>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: PROJECTSLIST.projects
    .filter((p) => p.is_show && p.study)
    .map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const p = PROJECTSLIST.projects.find(
    (item) => item.is_show && item.slug === params?.slug,
  );
  if (!p?.study) return { notFound: true };
  const { title, slug, description, study, stacks, link_demo, link_github } = p;
  return {
    props: {
      project: {
        title,
        description,
        slug,
        cover: study.image || p.image,
        study,
        stacks,
        ...(link_demo && { link_demo }),
        ...(link_github && { link_github }),
      },
    },
  };
};
