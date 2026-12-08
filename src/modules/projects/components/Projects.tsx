import { useState } from 'react';
import { ProjectItemProps } from '@/common/types/projects';
import ProjectCard from './ProjectCard';

const categories = [
  'All',
  'Products',
  'Research',
  'Websites',
  'Games',
] as const;

const Projects = ({ projects }: { projects: ProjectItemProps[] }) => {
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  const shown = projects.filter(
    (p) => p.is_show && (category === 'All' || p.category === category),
  );
  return (
    <>
      <div className='filter-bar'>
        <div
          className='filter-options'
          role='group'
          aria-label='Filter projects'
        >
          {categories.map((item) => (
            <button
              key={item}
              type='button'
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <span className='item-count' aria-live='polite'>
          {shown.length} {shown.length === 1 ? 'project' : 'projects'}
        </span>
      </div>
      <h2 className='sr-only'>Projects</h2>
      <div className='project-grid' key={category}>
        {shown.map((project, index) => (
          <ProjectCard key={project.slug} {...project} priority={index === 0} />
        ))}
      </div>
    </>
  );
};
export default Projects;
