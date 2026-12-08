import { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import PageSeo from '@/common/components/elements/PageSeo';

import Container from '@/common/components/elements/Container';
import { BlogDetailProps } from '@/common/types/blog';
import BlogDetail from '@/modules/blog/components/BlogDetail';
import { getBlogBySlug, getBlogSlugs } from '@/services/blog';

interface BlogDetailPageProps {
  blog: BlogDetailProps;
}

const BlogDetailPage: NextPage<BlogDetailPageProps> = ({ blog }) => {
  return (
    <>
      <PageSeo
        path={`/blogs/${blog.slug}`}
        title={blog.title}
        description={blog.excerpt}
        published={blog.date}
        image={blog.shareImage}
        imageAlt={
          blog.shareImage
            ? `${blog.title}, an essay by Swanand Wagh`
            : undefined
        }
      />
      <Container>
        <BlogDetail {...blog} />
      </Container>
    </>
  );
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getBlogSlugs().map((slug) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<BlogDetailPageProps> = async ({
  params,
}) => ({
  props: { blog: getBlogBySlug(params?.slug as string) },
});

export default BlogDetailPage;
