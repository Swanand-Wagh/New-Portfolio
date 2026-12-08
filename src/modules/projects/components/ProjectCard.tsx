import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { ProjectItemProps } from '@/common/types/projects';

const ProjectCard = ({
  title,
  slug,
  description,
  image,
  cover,
  study,
  link_demo,
  link_github,
  stacks,
  category,
  priority = false,
}: ProjectItemProps & { priority?: boolean }) => {
  const href = study
    ? `/projects/${slug}`
    : link_demo && link_demo !== '#'
      ? link_demo
      : link_github;
  return (
    <article className='work-card'>
      <Link
        className={'work-link' + (cover ? ' with-cover' : '')}
        href={href || '/projects'}
        target={study ? undefined : '_blank'}
        rel={study ? undefined : 'noreferrer'}
        aria-label={
          study
            ? `Read about ${title}`
            : `View ${title} ${link_demo ? 'project' : 'source code'} (opens in a new tab)`
        }
      >
        <div className='work-image'>
          <Image
            src={cover || image}
            alt=''
            fill
            priority={priority}
            sizes='(max-width: 700px) calc(100vw - 40px), (max-width: 1232px) calc(50vw - 44px), 560px'
          />
          {cover && (
            <div className='work-art-copy'>
              <span className='work-kind'>
                {slug === 'stuut' ? 'Voice engineering' : 'Natural sciences'}
              </span>
              <h3>{title}</h3>
            </div>
          )}
          <span className='work-arrow'>
            <FiArrowUpRight aria-hidden />
          </span>
        </div>
        {!cover && <h3 className='work-title'>{title}</h3>}
      </Link>
      <div className='work-info'>
        <span className='meta'>
          {category} <i aria-hidden>/</i> {stacks[0]}
        </span>
        <p>{description}</p>
        {link_github && link_github !== '#' && link_github !== href && (
          <a
            className='source-link'
            href={link_github}
            target='_blank'
            rel='noreferrer'
          >
            Source code <FiArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
};
export default ProjectCard;
