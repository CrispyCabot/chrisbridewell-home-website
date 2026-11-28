import type { StatTileProps } from './StatTileProps.js';

export function StatTile({ label, value, detail }: StatTileProps) {
  return (
    <div className="stat">
      <span className="stat__label">{label}</span>
      <span className="stat__value">{value}</span>
      {detail !== undefined && <span className="stat__detail">{detail}</span>}
    </div>
  );
}
