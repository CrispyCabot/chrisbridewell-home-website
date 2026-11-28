import type { BreakdownRow } from './BreakdownRow.js';

export interface BreakdownListProps {
  title: string;
  caption: string;
  rows: BreakdownRow[];
  limit: number;
}
