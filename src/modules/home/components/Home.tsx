import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiMapPin } from 'react-icons/fi';

import portrait from '@/assets/swanand-studio.webp';
import { PROJECTSLIST } from '@/common/constant/projects';
import { BlogItemProps } from '@/common/types/blog';
import BlogList from '@/modules/blog';
import ProjectCard from '@/modules/projects/components/ProjectCard';

const Home = ({ blogs }: { blogs: BlogItemProps[] }) => {
  const selected = PROJECTSLIST.projects.filter(
    ({ is_show, slug }) => is_show && ['stuut', 'entomon'].includes(slug),
  );
  return (
    <div className='site-width'>
      <section className='home-hero' aria-labelledby='home-name'>
        <div className='hero-copy'>
          <p className='role-label'>
            <span aria-hidden /> Software engineer &amp; founder
          </p>
          <h1 id='home-name'>
            Swanand <br />
            <em>Wagh.</em>
          </h1>
          <p className='hero-intro'>
            I build voice agents at{' '}
            <a href='https://stuut.ai/' target='_blank' rel='noreferrer'>
              Stuut
            </a>
            . I started my first company at 18. Here I share what I’m building
            and what keeps me up at night.
          </p>
          <div className='hero-actions'>
            <Link className='primary-link' href='/projects'>
              Explore my work <FiArrowRight />
            </Link>
            <Link className='text-link' href='/blogs'>
              Read my writing <FiArrowRight />
            </Link>
          </div>
        </div>
        <figure className='portrait'>
          <div className='portrait-print'>
            <Image
              alt='Portrait of Swanand Wagh'
              src={portrait}
              priority
              sizes='(max-width: 700px) calc(100vw - 40px), (max-width: 1230px) 44vw, 490px'
            />
          </div>
          <figcaption>
            <span>
              <FiMapPin /> San Francisco, CA
            </span>
            <span>Born in Pune, India</span>
          </figcaption>
        </figure>
      </section>
      <section className='home-section' aria-labelledby='selected-work'>
        <div className='section-heading'>
          <h2 id='selected-work'>
            Selected <em>work</em>
          </h2>
          <Link className='text-link' href='/projects'>
            All projects <FiArrowRight />
          </Link>
        </div>
        <div className='project-grid'>
          {selected.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </section>
      {blogs.length > 0 && (
        <section className='home-section' aria-labelledby='recent-writing'>
          <div className='section-heading'>
            <h2 id='recent-writing'>
              Recent <em>writing</em>
            </h2>
            <Link className='text-link' href='/blogs'>
              All essays <FiArrowRight />
            </Link>
          </div>
          <BlogList blogs={blogs} />
        </section>
      )}
      <section className='home-note'>
        <h2>
          What I <em>believe</em>
        </h2>
        <div>
          <p>
            “I choose to build. To take risks. To spend my best years creating
            meaningful things instead of optimizing for safety.”
          </p>
          <Link className='text-link' href='/about'>
            My story <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
};
export default Home;
