import Image from 'next/image';
import { ABOUT } from '@/common/constant/about';
import Skills from './Skills';

const Story = () => (
  <>
    <div className='story-layout'>
      <figure className='story-photo'>
        <Image
          src='/images/blog/blog1.png'
          alt='Swanand presenting his work to a classroom'
          width={1086}
          height={1448}
          sizes='(max-width: 700px) 78vw, 320px'
        />
        <figcaption>Presenting one of my projects.</figcaption>
      </figure>
      <div
        className='story-prose'
        dangerouslySetInnerHTML={{ __html: ABOUT }}
      />
    </div>
    <Skills />
  </>
);
export default Story;
