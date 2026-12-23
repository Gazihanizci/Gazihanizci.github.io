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
      { name: 'Hibernate / JPA' },
      { name: 'RESTful API' },
      { name: 'JWT' },
      { name: 'RBAC' },
    ],
  },
  {
    key: 'database',
    titleKey: 'skills.categories.database',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
    ],
  },
  {
    key: 'languages',
    titleKey: 'skills.categories.languages',
    skills: [
      { name: 'Java' },
      { name: 'Python' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'SQL' },
      { name: 'Go' },
      { name: 'C / C++' },
      { name: 'C#' },
      { name: 'PHP' },
    ],
  },
  {
    key: 'frontend',
    titleKey: 'skills.categories.frontend',
    skills: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'HTML / CSS' },
    ],
  },
  {
    key: 'mobile',
    titleKey: 'skills.categories.mobile',
    skills: [
      { name: 'React Native' },
      { name: 'Flutter' },
      { name: 'Firebase' },
    ],
  },
  {
    key: 'tools',
    titleKey: 'skills.categories.tools',
    skills: [
      { name: 'Git' },
      { name: 'Docker' },
      { name: 'Linux' },
      { name: 'Swagger / OpenAPI' },
    ],
  },
  {
    key: 'cybersecurity',
    titleKey: 'skills.categories.cybersecurity',
    skills: [
      { name: 'Web Penetration Testing' },
      { name: 'Malware Analysis' },
      { name: 'Cyber Threat Intelligence (CTI)' },
      { name: 'Blue Team' },
    ],
  },
  {
    key: 'research',
    titleKey: 'skills.categories.research',
    skills: [
      { name: 'Post-Quantum Cryptography' },
      { name: 'Side-Channel Analysis' },
      { name: 'Machine Learning' },
      { name: 'Deep Learning' },
    ],
  },
];
