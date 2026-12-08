import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import { EducationProps } from '@/common/types/education';

const EducationCard = ({
  school,
  major,
  logo,
  degree,
  start_year,
  end_year,
  location,
  link,
}: EducationProps) => (
  <article className='history-row'>
    {logo && (
      <Image
        className='history-logo'
        src={logo}
        alt=''
        width={48}
        height={48}
        sizes='48px'
      />
    )}
    <div>
      <h3>{school}</h3>
      <p>
        {degree} · {major}
      </p>
      <p className='meta'>
        {start_year} – {end_year || 'Present'} · {location}
      </p>
    </div>
    {link && (
      <a
        href={link}
        className='history-link'
        aria-label={`Visit ${school}`}
        target='_blank'
        rel='noreferrer'
      >
        <FiArrowUpRight />
      </a>
    )}
  </article>
);
export default EducationCard;
