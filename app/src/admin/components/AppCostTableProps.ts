import type { AppCostSummary } from '../AppCostSummary.js';
import type { Granularity } from '../Granularity.js';

export interface AppCostTableProps {
  summaries: AppCostSummary[];
  granularity: Granularity;
  colorOf: (project: string) => string;
  selected: string | null;
  onSelect: (project: string | null) => void;
}
