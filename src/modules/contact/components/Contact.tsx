import { FiArrowUpRight, FiCalendar, FiMail } from 'react-icons/fi';
import { SOCIAL_MEDIA } from '@/common/constant/menu';

const Contact = () => (
  <>
    <div className='contact-grid'>
      <a
        className='contact-panel contact-email'
        href='mailto:swanandwagh7@gmail.com'
      >
        <FiMail className='contact-icon' />
        <div>
          <h2>Email me</h2>
          <p>swanandwagh7@gmail.com</p>
        </div>
        <FiArrowUpRight className='contact-arrow' />
      </a>
      <a
        className='contact-panel contact-calendar'
        href='https://calendly.com/swanandwagh/alias'
        target='_blank'
        rel='noreferrer'
      >
        <FiCalendar className='contact-icon' />
        <div>
          <h2>Book a call</h2>
          <p>30 minutes on Google Meet</p>
        </div>
        <FiArrowUpRight className='contact-arrow' />
      </a>
    </div>
    <div className='social-links'>
      {SOCIAL_MEDIA.filter((item) => item.isShow && item.title !== 'Email').map(
        (item) => (
          <a key={item.title} href={item.href} target='_blank' rel='noreferrer'>
            {item.icon}
            {item.title === 'Linkedin'
              ? 'LinkedIn'
              : item.title === 'Github'
                ? 'GitHub'
                : item.title}
            <FiArrowUpRight />
          </a>
        ),
      )}
    </div>
  </>
);
export default Contact;
