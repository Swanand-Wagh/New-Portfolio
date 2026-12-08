import type { AppProps } from 'next/app';
import dynamic from 'next/dynamic';
import { ThemeProvider } from 'next-themes';

import 'tailwindcss/tailwind.css';
import '@/common/styles/globals.css';

import Layout from '@/common/components/layouts';

const ProgressBar = dynamic(
  () => import('@/common/components/elements/ProgressBar'),
  { ssr: false },
);

const App = ({ Component, pageProps }: AppProps) => {
  return (
    <ThemeProvider attribute='class' defaultTheme='light'>
      <Layout>
        <ProgressBar />
        <Component {...pageProps} />
      </Layout>
    </ThemeProvider>
  );
};

export default App;
