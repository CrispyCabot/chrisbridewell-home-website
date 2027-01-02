import type { DemoFeature } from './DemoFeature.js';
import type { DemoScreen } from './DemoScreen.js';

export interface ProjectDemo {
  slug: string;
  name: string;
  intro: string[];
  note: string;
  stack: string[];
  features: DemoFeature[];
  screensCss: string;
  screens: DemoScreen[];
}
