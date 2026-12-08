import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';
import { resumeImageUrl, resumeUrl } from '@/common/constant/resume';

export default function Resume() {
  return (
    <div className='space-y-5'>
      <div className='flex flex-wrap items-center gap-5'>
        <a
          href='/api/resume'
          target='_blank'
          rel='noreferrer'
          className='primary-link'
        >
          View PDF <FiArrowUpRight aria-hidden />
        </a>
        <a
          href={resumeUrl}
          target='_blank'
          rel='noreferrer'
          className='text-link'
          data-umami-event='Open résumé'
        >
          Open résumé in Google Docs <FiArrowUpRight aria-hidden />
        </a>
      </div>
      <a
        href='/api/resume'
        target='_blank'
        rel='noreferrer'
        className='resume-preview'
        aria-label='Read the full résumé as a PDF (opens in a new tab)'
      >
        <Image
          src={resumeImageUrl}
          quality={45}
          width={800}
          height={1035}
          alt='First page of Swanand Wagh’s résumé'
          sizes='(max-width: 700px) calc(100vw - 40px), (max-width: 864px) calc(100vw - 64px), 800px'
          priority
        />
      </a>
    </div>
  );
}
