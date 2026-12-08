import { GetStaticProps, NextPage } from 'next';
import PageSeo from '@/common/components/elements/PageSeo';

import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';
import { BlogItemProps } from '@/common/types/blog';
import BlogList from '@/modules/blog';
import { getAllBlogs } from '@/services/blog';

const PAGE_TITLE = 'Writing';
const PAGE_DESCRIPTION =
  'Personal essays on work, ambition, and the decisions that shaped me.';

interface BlogPageProps {
  blogs: BlogItemProps[];
}

const BlogPage: NextPage<BlogPageProps> = ({ blogs }) => {
  return (
    <>
      <PageSeo
        path='/blogs'
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
      />
      <Container>
        <PageHeading title={PAGE_TITLE} description={PAGE_DESCRIPTION} />
        <h2 className='sr-only'>Essays</h2>
        <BlogList blogs={blogs} prioritizeFirst />
      </Container>
    </>
  );
};

export const getStaticProps: GetStaticProps<BlogPageProps> = async () => ({
  props: { blogs: getAllBlogs() },
});

export default BlogPage;
