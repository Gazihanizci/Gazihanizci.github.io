export interface Project {
  id: string;
  titleKey: string;
  categoryKey: string;
  descriptionKey: string;
  featuresKey: string;
  technologies: string[];
  image: string;
  noteKey?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'fintech',
    titleKey: 'projects.items.fintech.title',
    categoryKey: 'projects.items.fintech.category',
    descriptionKey: 'projects.items.fintech.description',
    featuresKey: 'projects.items.fintech.features',
    technologies: ['Spring Boot', 'React Native', 'JWT'],
    image: './images/projects/fintech.svg',
  },
  {
    id: 'workflow',
    titleKey: 'projects.items.workflow.title',
    categoryKey: 'projects.items.workflow.category',
    descriptionKey: 'projects.items.workflow.description',
    featuresKey: 'projects.items.workflow.features',
    technologies: ['Java', 'Spring Boot', 'React', 'React Native'],
    image: './images/projects/workflow.svg',
  },
  {
    id: 'cybersecurity',
    titleKey: 'projects.items.cybersecurity.title',
    categoryKey: 'projects.items.cybersecurity.category',
    descriptionKey: 'projects.items.cybersecurity.description',
    featuresKey: 'projects.items.cybersecurity.features',
    technologies: ['Flutter', 'Firebase'],
    image: './images/projects/cybersecurity.svg',
  },
  {
    id: 'quantum',
    titleKey: 'projects.items.quantum.title',
    categoryKey: 'projects.items.quantum.category',
    descriptionKey: 'projects.items.quantum.description',
    featuresKey: 'projects.items.quantum.features',
    technologies: ['Python', 'CRYSTALS-Kyber', '1D-CNN'],
    image: './images/projects/quantum.svg',
  },
  {
    id: 'procurement',
    titleKey: 'projects.items.procurement.title',
    categoryKey: 'projects.items.procurement.category',
    descriptionKey: 'projects.items.procurement.description',
    featuresKey: 'projects.items.procurement.features',
    technologies: ['React', 'REST API'],
    image: './images/projects/procurement.svg',
    noteKey: 'projects.items.procurement.note',
  },
  {
    id: 'tfdb',
    titleKey: 'projects.items.tfdb.title',
    categoryKey: 'projects.items.tfdb.category',
    descriptionKey: 'projects.items.tfdb.description',
    featuresKey: 'projects.items.tfdb.features',
    technologies: ['Python', 'Web Scraping', 'Data Processing'],
    image: './images/projects/tfdb.svg',
    noteKey: 'projects.items.tfdb.note',
  },
];
