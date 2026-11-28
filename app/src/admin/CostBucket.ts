export interface CostBucket {
  key: string;
  label: string;
  byProject: Record<string, number>;
  total: number;
  /** The bucket covers today, so it is still filling in. */
  partial: boolean;
}
