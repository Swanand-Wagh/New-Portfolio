import { differenceInMonths, format, parseISO } from 'date-fns';
import Image from 'next/image';
import { useId, useState } from 'react';
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi';
import { CareerProps } from '@/common/types/careers';

const CareerCard = ({
  position,
  company,
  logo,
  location,
  location_type,
  start_date,
  end_date,
  link,
  type,
  responsibilities,
}: CareerProps) => {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const start = parseISO(start_date);
  const end = end_date ? parseISO(end_date) : new Date();
  const totalMonths = differenceInMonths(end, start) + 1;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const duration = [years ? `${years} yr` : '', months ? `${months} mo` : '']
    .filter(Boolean)
    .join(' ');
  return (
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
        <h3>{company}</h3>
        <p>
          {position} <span className='history-muted'>· {location}</span>
        </p>
        <p className='meta'>
          {format(start, 'MMM yyyy')} –{' '}
          {end_date ? format(end, 'MMM yyyy') : 'Present'} · {duration} · {type}{' '}
          · {location_type}
        </p>
        {!!responsibilities?.length && (
          <>
            <button
              className='history-details'
              type='button'
              aria-expanded={expanded}
              aria-controls={id}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? 'Hide' : 'Show'} Responsibilities <FiChevronDown />
            </button>
            <ul className='responsibilities' id={id} hidden={!expanded}>
              {responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}
      </div>
      {link && link !== '#' && (
        <a
          className='history-link'
          aria-label={`Visit ${company}`}
          href={link}
          target='_blank'
          rel='noreferrer'
        >
          <FiArrowUpRight />
        </a>
      )}
    </article>
  );
};
export default CareerCard;
