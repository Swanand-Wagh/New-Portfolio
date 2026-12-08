import { GetStaticProps } from 'next';
import PageSeo from '@/common/components/elements/PageSeo';

import { BlogItemProps } from '@/common/types/blog';
import Home from '@/modules/home';
import { getAllBlogs } from '@/services/blog';

interface Props {
  blogs: BlogItemProps[];
}

export default function HomePage({ blogs }: Props) {
  return (
    <>
      <PageSeo
        path='/'
        title='Swanand Wagh | Engineer & Founder'
        description='Swanand Wagh builds voice agents at Stuut and writes about engineering, startups, and ambition.'
      />
      <Home blogs={blogs} />
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { blogs: getAllBlogs().slice(0, 3) },
});
