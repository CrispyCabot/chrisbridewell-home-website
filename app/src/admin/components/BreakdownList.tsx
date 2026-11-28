import { money } from '../format.js';
import type { BreakdownListProps } from './BreakdownListProps.js';

export function BreakdownList({ title, caption, rows, limit }: BreakdownListProps) {
  const shown = rows.slice(0, limit);
  const max = Math.max(...shown.map((r) => r.amount), 0);

  return (
    <div className="panel">
      <h3>{title}</h3>
      <p className="panel__caption">{caption}</p>
      {shown.length === 0 ? (
        <p className="panel__empty">Nothing billed yet.</p>
      ) : (
        <ol className="breakdown">
          {shown.map((row) => (
            <li key={row.key}>
              <div className="breakdown__text">
                <span className="breakdown__label">{row.label}</span>
                {row.detail !== undefined && <span className="breakdown__detail">{row.detail}</span>}
              </div>
              <span className="breakdown__amount">{money(row.amount)}</span>
              <span className="breakdown__bar" style={{ width: `${max > 0 ? (row.amount / max) * 100 : 0}%` }} />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
