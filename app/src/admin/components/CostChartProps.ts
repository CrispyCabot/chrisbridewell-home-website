import type { CostBucket } from '../CostBucket.js';

export interface CostChartProps {
  buckets: CostBucket[];
  /** Stack order, bottom first. */
  projects: string[];
  colorOf: (project: string) => string;
}
