import { STACKS } from '@/common/constant/stacks';

const Skills = () => (
  <section className='skills-block'>
    <h2>Tools I work with</h2>
    <ul>
      {Object.entries(STACKS).map(([name, icon]) => (
        <li key={name}>
          <span aria-hidden>{icon}</span>
          {name}
        </li>
      ))}
    </ul>
  </section>
);
export default Skills;
