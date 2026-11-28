export interface Project {
  name: string;
  summary: string;
  stack: string[];
  sourceUrl: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
}
