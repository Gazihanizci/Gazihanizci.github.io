export interface Skill {
  name: string;
}

export interface SkillCategory {
  key: string;
  titleKey: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    key: 'backend',
    titleKey: 'skills.categories.backend',
    skills: [
      { name: 'Java' },
      { name: 'Spring Boot' },
      { name: 'Hibernate' },
      { name: 'JPA' },
      { name: 'RESTful API' },
      { name: 'JWT' },
    ],
  },
  {
    key: 'frontend',
    titleKey: 'skills.categories.frontend',
    skills: [
      { name: 'React' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'HTML' },
      { name: 'CSS' },
    ],
  },
  {
    key: 'mobile',
    titleKey: 'skills.categories.mobile',
    skills: [
      { name: 'Flutter' },
      { name: 'React Native' },
    ],
  },
  {
    key: 'languages',
    titleKey: 'skills.categories.languages',
    skills: [
      { name: 'Python' },
      { name: 'Java' },
      { name: 'C' },
      { name: 'C++' },
      { name: 'C#' },
      { name: 'PHP' },
      { name: 'Go' },
      { name: 'SQL' },
    ],
  },
  {
    key: 'database',
    titleKey: 'skills.categories.database',
    skills: [
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
    ],
  },
  {
    key: 'tools',
    titleKey: 'skills.categories.tools',
    skills: [
      { name: 'Git' },
      { name: 'Docker' },
      { name: 'Linux' },
      { name: 'Swagger' },
      { name: 'OpenAPI' },
    ],
  },
  {
    key: 'research',
    titleKey: 'skills.categories.research',
    skills: [
      { name: 'Cyber Security' },
      { name: 'Machine Learning' },
      { name: 'Deep Learning' },
    ],
  },
];

