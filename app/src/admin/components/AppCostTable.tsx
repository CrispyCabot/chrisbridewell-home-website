import { appName } from '../apps.js';
import { PERIOD_DAYS } from '../costMath.js';
import { money } from '../format.js';
import type { AppCostTableProps } from './AppCostTableProps.js';

export function AppCostTable({ summaries, granularity, colorOf, selected, onSelect }: AppCostTableProps) {
  const total30 = summaries.reduce((a, s) => a + s.last30Days, 0);
  const rows = [...summaries].sort((a, b) => b.last30Days - a.last30Days);

  return (
    <div className="tablewrap">
      <table className="costtable">
        <thead>
          <tr>
            <th scope="col">App</th>
            <th scope="col">Per {granularity}</th>
            <th scope="col">Month to date</th>
            <th scope="col">Projected month</th>
            <th scope="col">Last month</th>
            <th scope="col">Share (30 days)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.project} className={selected === s.project ? 'is-selected' : undefined}>
              <th scope="row">
                <button
                  type="button"
                  className="linkbutton"
                  aria-pressed={selected === s.project}
                  onClick={() => onSelect(selected === s.project ? null : s.project)}
                >
                  <i className="swatch" style={{ background: colorOf(s.project) }} />
                  {appName(s.project)}
                </button>
              </th>
              <td>{money(s.averagePerDay * PERIOD_DAYS[granularity])}</td>
              <td>{money(s.monthToDate)}</td>
              <td>{money(s.projectedMonth)}</td>
              <td>{money(s.lastMonth)}</td>
              <td>{total30 > 0 ? `${Math.round((s.last30Days / total30) * 100)}%` : '–'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="panel__caption">
        "Per {granularity}" is the average daily cost over the last 30 full days, scaled to a {granularity}. Click an
        app to filter the charts and breakdowns.
      </p>
    </div>
  );
}
