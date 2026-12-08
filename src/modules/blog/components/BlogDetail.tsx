import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';
import MarkdownRenderer from '@/common/components/elements/MarkdownRenderer';
import { formatDate } from '@/common/helpers';
import { BlogDetailProps } from '@/common/types/blog';

const BlogDetail = ({
  title,
  date,
  content,
  reading_time,
  tags,
}: BlogDetailProps) => (
  <article key={title} className='reading-column'>
    <header className='article-header'>
      <Link className='text-link' href='/blogs'>
        <FiArrowLeft /> All writing
      </Link>
      <h1>{title}</h1>
      <div className='article-byline'>
        <Link href='/about'>Swanand Wagh</Link>
        <span aria-hidden>·</span>
        <time dateTime={date}>{formatDate(date, 'MMMM d, yyyy')}</time>
        <span aria-hidden>·</span>
        <span>{reading_time} min read</span>
      </div>
    </header>
    <div className='article-prose'>
      <MarkdownRenderer>{content}</MarkdownRenderer>
    </div>
    <footer className='article-end'>
      <div className='meta'>{tags.join(' / ')}</div>
      <Link className='text-link' href='/blogs'>
        <FiArrowLeft /> Back to writing
      </Link>
    </footer>
  </article>
);
export default BlogDetail;
