import { CAREERS } from '@/common/constant/careers';
import CareerCard from './CareerCard';

const CareerList = () => (
  <section className='history-list'>
    <h2 className='sr-only'>Career history</h2>
    {CAREERS.map((career) => (
      <CareerCard key={career.company} {...career} />
    ))}
  </section>
);
export default CareerList;
