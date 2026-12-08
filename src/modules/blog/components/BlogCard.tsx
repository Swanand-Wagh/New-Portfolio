import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { formatDate } from '@/common/helpers';
import { BlogItemProps } from '@/common/types/blog';

const BlogCard = ({
  title,
  image,
  date,
  slug,
  excerpt,
  reading_time,
  priority = false,
}: BlogItemProps & { priority?: boolean }) => (
  <article>
    <Link className='essay-row' href={`/blogs/${slug}`}>
      <div className='essay-thumb'>
        <Image
          src={image || '/images/placeholder.png'}
          alt=''
          fill
          sizes='(max-width: 700px) 84px, 145px'
          priority={priority}
        />
      </div>
      <div className='essay-summary'>
        <div className='meta'>
          <time dateTime={date}>{formatDate(date, 'MMM d, yyyy')}</time>
          <i aria-hidden>/</i>
          {reading_time} min read
        </div>
        <h3>{title}</h3>
        <p>{excerpt}</p>
      </div>
      <span className='essay-arrow'>
        <FiArrowUpRight aria-hidden />
      </span>
    </Link>
  </article>
);
export default BlogCard;
