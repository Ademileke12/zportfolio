export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  color: string;
}

export interface Tool {
  name: string;
  icon: string; // URL or Lucide component name
}

export enum SectionId {
  HERO = 'hero',
  VAULT = 'vault',
  STATS = 'stats',
  INVENTORY = 'inventory',
  TERMINAL = 'terminal',
}