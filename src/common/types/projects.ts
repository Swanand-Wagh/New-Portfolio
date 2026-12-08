export interface ProjectItemProps {
  title: string;
  slug: string;
  category: 'Products' | 'Research' | 'Websites' | 'Games';
  cover?: string;
  study?: {
    role: string;
    sections: { title: string; body: string }[];
    essay?: { title: string; href: string };
  };
  description: string;
  image: string;
  link_demo?: string;
  link_github?: string;
  stacks: string[];
  content?: string;
  is_show: boolean;
  is_featured: boolean;
  updated_at: Date;
}

export interface ProjectsProps {
  projects: ProjectItemProps[];
}
