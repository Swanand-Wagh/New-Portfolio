export const aboutSections = [
  'intro',
  'resume',
  'career',
  'education',
] as const;
export type AboutSection = (typeof aboutSections)[number];

export const aboutPath = (section: AboutSection) =>
  section === 'intro' ? '/about' : `/about/${section}`;
