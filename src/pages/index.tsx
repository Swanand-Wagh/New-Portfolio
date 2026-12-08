import { GetStaticProps } from 'next';
import { NextSeo } from 'next-seo';

import { BlogItemProps } from '@/common/types/blog';
import Home from '@/modules/home';
import { getAllBlogs } from '@/services/blog';

interface Props {
  blogs: BlogItemProps[];
}

export default function HomePage({ blogs }: Props) {
  return (
    <>
      <NextSeo title='Swanand Wagh' titleTemplate='%s | Engineer & Founder' />
      <Home blogs={blogs} />
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { blogs: getAllBlogs().slice(0, 3) },
});
