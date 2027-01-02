import type { AndroidTesting } from './AndroidTesting.js';

export interface Project {
  name: string;
  summary: string;
  stack: string[];
  sourceUrl?: string;
  liveUrl?: string;
  demoPath?: string;
  image?: string;
  imageAlt?: string;
  androidTesting?: AndroidTesting;
}
