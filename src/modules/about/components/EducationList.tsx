import { EDUCATION } from '@/common/constant/education';
import EducationCard from './EducationCard';

const EducationList = () => (
  <section className='history-list'>
    <h2 className='sr-only'>Education history</h2>
    {EDUCATION.map((school) => (
      <EducationCard key={school.school} {...school} />
    ))}
  </section>
);
export default EducationList;
