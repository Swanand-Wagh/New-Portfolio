import type { AppProps } from 'next/app';
import dynamic from 'next/dynamic';
import { DefaultSeo } from 'next-seo';
import { ThemeProvider } from 'next-themes';

import 'tailwindcss/tailwind.css';
import '@/common/styles/globals.css';

import Layout from '@/common/components/layouts';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://swanandwagh.me';

const ProgressBar = dynamic(
  () => import('@/common/components/elements/ProgressBar'),
  { ssr: false },
);

const App = ({ Component, pageProps }: AppProps) => {
  return (
    <>
      <DefaultSeo
        defaultTitle='Swanand Wagh - Software Engineer'
        titleTemplate='%s - Swanand Wagh'
        description='Swanand Wagh builds voice agents at Stuut and writes about engineering, startups, and ambition.'
        canonical={SITE_URL}
        openGraph={{
          type: 'website',
          locale: 'en_US',
          url: SITE_URL,
          siteName: 'Swanand Wagh',
          title: 'Swanand Wagh - Software Engineer',
          description:
            'Swanand Wagh builds voice agents at Stuut and writes about engineering, startups, and ambition.',
          images: [
            {
              url: `${SITE_URL}/images/swanand.png`,
              width: 400,
              height: 400,
              alt: 'Swanand Wagh',
            },
          ],
        }}
        twitter={{
          handle: '@swanandwagh1208',
          cardType: 'summary',
        }}
        additionalMetaTags={[{ name: 'author', content: 'Swanand Wagh' }]}
      />

      <ThemeProvider attribute='class' defaultTheme='light'>
        <Layout>
          <ProgressBar />
          <Component {...pageProps} />
        </Layout>
      </ThemeProvider>
    </>
  );
};

export default App;
