export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  demoUrl?: string;
}

export interface Advantage {
  icon: string;
  title: string;
  description: string;
  stats: string;
  label: string;
}

export interface LabTemplate {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  templateType: 'vinyl' | 'hologram' | 'fluid' | 'grid' | 'glass';
  accentColor: string;
}
