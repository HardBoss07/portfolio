export type ProjectTier = 'flagship' | 'project' | 'archive';
export type ProjectCategory = 'Systems & Tools' | 'Fullstack Web' | 'Experiments';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectMetadata {
  slug: string;
  title: string;
  description: string;
  intro: string;
  repoLink: string;
  date: string;
  tier: ProjectTier;
  category: ProjectCategory;
  metrics?: ProjectMetric[];
  downloadLink?: string;
  downloadText?: string;
  liveDemoLink?: string;
  liveDemoText?: string;
  videoYoutubeId?: string;
  techStack: string | string[];
  hasImage?: boolean;
}

export interface ProjectData {
  metadata: ProjectMetadata;
  content: string;
}
