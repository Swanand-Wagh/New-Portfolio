import { FiArrowUpRight } from 'react-icons/fi';
import { resumeUrl } from '@/common/constant/resume';

export default function Resume() {
  return (
    <div className='space-y-5'>
      <a
        href={resumeUrl}
        target='_blank'
        rel='noreferrer'
        className='text-link'
        data-umami-event='Open résumé'
      >
        Open résumé <FiArrowUpRight aria-hidden />
      </a>
      <iframe
        src='/api/resume'
        title='Swanand Wagh’s résumé'
        width='100%'
        height='800'
        className='resume-document'
      />
    </div>
  );
}
