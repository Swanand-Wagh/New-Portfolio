import { BlogItemProps } from '@/common/types/blog';
import BlogCard from './BlogCard';

const BlogList = ({
  blogs,
  prioritizeFirst = false,
}: {
  blogs: BlogItemProps[];
  prioritizeFirst?: boolean;
}) =>
  blogs.length ? (
    <div className='essay-list'>
      {blogs.map((blog, i) => (
        <BlogCard
          key={blog.slug}
          {...blog}
          priority={prioritizeFirst && i === 0}
        />
      ))}
    </div>
  ) : (
    <p>No essays yet.</p>
  );
export default BlogList;
