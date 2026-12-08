import { useRouter } from 'next/router';
import {
  HiOutlineAcademicCap as EducationIcon,
  HiOutlineBookmark as AboutIcon,
  HiOutlineBriefcase as CareerIcon,
  HiOutlineDocumentText as ResumeIcon,
} from 'react-icons/hi';

import { Tabs } from '@/common/components/elements/Tabs';

import CareerList from './CareerList';
import EducationList from './EducationList';
import Resume from './Resume';
import Story from './Story';

const About = () => {
  const router = useRouter();
  const tabs = [
    {
      name: 'intro',
      label: (
        <TabLabel>
          <AboutIcon size={17} /> Intro
        </TabLabel>
      ),
      children: <Story />,
    },
    {
      name: 'resume',
      label: (
        <TabLabel>
          <ResumeIcon size={17} /> Resume
        </TabLabel>
      ),
      children: <Resume />,
    },
    {
      name: 'career',
      label: (
        <TabLabel>
          <CareerIcon size={17} /> Career
        </TabLabel>
      ),
      children: <CareerList />,
    },
    {
      name: 'education',
      label: (
        <TabLabel>
          <EducationIcon size={17} /> Education
        </TabLabel>
      ),
      children: <EducationList />,
    },
  ];
  const active = Math.max(
    0,
    tabs.findIndex((tab) => tab.name === router.query.tab),
  );
  return (
    <Tabs
      tabs={tabs}
      active={active}
      onSelect={(index) => {
        const query = { ...router.query };
        if (index === 0) delete query.tab;
        else query.tab = tabs[index].name;
        void router.replace({ pathname: '/about', query }, undefined, {
          shallow: true,
          scroll: false,
        });
      }}
    />
  );
};

export default About;

const TabLabel = ({ children }: { children: React.ReactNode }) => (
  <div className='flex items-center justify-center gap-1.5'>{children}</div>
);
