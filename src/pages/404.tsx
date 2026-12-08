import Link from 'next/link';
import { NextSeo } from 'next-seo';
import { FiArrowLeft } from 'react-icons/fi';
import Container from '@/common/components/elements/Container';
import PageHeading from '@/common/components/elements/PageHeading';

export default function NotFound() {
  return (
    <Container>
      <NextSeo title='Page not found | Swanand Wagh' noindex />
      <div className='not-found'>
        <p className='meta'>404</p>
        <PageHeading
          title='Page not found'
          description='That page may have moved, or the address may be mistyped.'
        />
        <Link className='primary-link' href='/'>
          <FiArrowLeft /> Back to home
        </Link>
      </div>
    </Container>
  );
}
