import { useCallback, useEffect, useMemo, useState } from 'react';
import { appColor, appName, UNTAGGED } from '../apps.js';
import { fetchCosts, refreshCosts } from '../costApi.js';
import { buckets, nextMonthDays, PERIOD_DAYS, projectsIn, serviceCosts, summaries } from '../costMath.js';
import type { CostSnapshot } from '../CostSnapshot.js';
import { dateTime, money } from '../format.js';
import type { Granularity } from '../Granularity.js';
import { AppCostTable } from './AppCostTable.js';
import { BreakdownList } from './BreakdownList.js';
import { CostChart } from './CostChart.js';
import type { CostOverviewProps } from './CostOverviewProps.js';
import { StatTile } from './StatTile.js';

const ALL = '__all';
const GRANULARITIES: Granularity[] = ['day', 'month', 'year'];
const RANGE_LABEL: Record<Granularity, string> = {
  day: 'Last 30 days',
  month: 'Last 12 months',
  year: 'By year',
};

export function CostOverview({ accessToken }: CostOverviewProps) {
  const [snapshot, setSnapshot] = useState<CostSnapshot | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [granularity, setGranularity] = useState<Granularity>('day');
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchCosts(accessToken).then(
      (s) => !cancelled && setSnapshot(s),
      (err: unknown) => !cancelled && setError(err instanceof Error ? err.message : String(err)),
    );
    return () => {
      cancelled = true;
    };
  }, [accessToken]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      setSnapshot(await refreshCosts(accessToken));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setRefreshing(false);
    }
  }, [accessToken]);

  const derived = useMemo(() => {
    if (snapshot === null) return null;
    const projects = projectsIn(snapshot);
    return { projects, summaries: summaries(snapshot) };
  }, [snapshot]);

  if (error !== null && snapshot === null) return <p className="notice notice--error">Could not load costs: {error}</p>;
  if (snapshot === null || derived === null) return <p className="notice">Loading costs…</p>;

  const colorOf = (p: string) => appColor(p, derived.projects);
  const chartProjects = selected === null ? derived.projects : [selected];
  const chartBuckets = buckets(snapshot, granularity, selected);
  const scope = selected === null ? derived.summaries : derived.summaries.filter((s) => s.project === selected);
  const sum = (pick: (s: (typeof scope)[number]) => number) => scope.reduce((a, s) => a + pick(s), 0);

  const monthToDate = sum((s) => s.monthToDate);
  const perDay = sum((s) => s.averagePerDay);
  const forecast = selected === null ? snapshot.forecast : null;
  const forecastMonth = forecast !== null ? monthToDate + forecast.restOfMonth : sum((s) => s.projectedMonth);
  const nextMonth = forecast !== null ? forecast.nextMonth : perDay * nextMonthDays(snapshot);

  const total30 = derived.summaries.reduce((a, s) => a + s.last30Days, 0);
  const untagged30 = derived.summaries.find((s) => s.project === UNTAGGED)?.last30Days ?? 0;
  const mostlyUntagged = total30 > 0 && untagged30 / total30 > 0.5;

  const services = serviceCosts(snapshot, selected).map((s) => ({ key: s.service, label: s.service, amount: s.amount }));
  const usage = snapshot.topUsage
    .filter((u) => selected === null || u.project === selected)
    .map((u) => ({
      key: `${u.project}/${u.usageType}`,
      label: u.usageType,
      ...(selected === null ? { detail: appName(u.project) } : {}),
      amount: u.amount,
    }));

  return (
    <div className="costs">
      <div className="toolbar">
        <div className="segmented" role="group" aria-label="Period">
          {GRANULARITIES.map((g) => (
            <button key={g} type="button" aria-pressed={granularity === g} onClick={() => setGranularity(g)}>
              {g[0]!.toUpperCase() + g.slice(1)}
            </button>
          ))}
        </div>
        <label className="select">
          <span>App</span>
          <select
            value={selected ?? ALL}
            onChange={(e) => setSelected(e.target.value === ALL ? null : e.target.value)}
          >
            <option value={ALL}>All apps</option>
            {derived.projects.map((p) => (
              <option key={p} value={p}>
                {appName(p)}
              </option>
            ))}
          </select>
        </label>
        <span className="toolbar__spacer" />
        <span className="toolbar__meta">Updated {dateTime(snapshot.generatedAt)}</span>
        <button type="button" className="btn-secondary" onClick={() => void refresh()} disabled={refreshing}>
          {refreshing ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>

      {error !== null && <p className="notice notice--error">{error}</p>}
      {mostlyUntagged && (
        <p className="notice">
          Most of the last 30 days is untagged. Cost Explorer can take a day to apply a newly activated project tag,
          and longer to backfill past months; check Cost allocation tags in Billing if this persists.
        </p>
      )}

      <div className="stats">
        <StatTile label={`Per ${granularity}`} value={money(perDay * PERIOD_DAYS[granularity])} detail="At the last 30 days' rate" />
        <StatTile label="Month to date" value={money(monthToDate)} />
        <StatTile
          label="Forecast this month"
          value={money(forecastMonth)}
          detail={
            forecast !== null
              ? `AWS forecast, ${money(monthToDate + forecast.restOfMonthLow)} to ${money(monthToDate + forecast.restOfMonthHigh)}`
              : 'Projected from the 30-day average'
          }
        />
        <StatTile
          label="Next month"
          value={money(nextMonth)}
          detail={forecast !== null ? 'AWS forecast' : 'Projected from the 30-day average'}
        />
        <StatTile label="Last month" value={money(sum((s) => s.lastMonth))} />
      </div>

      <div className="panel">
        <div className="panel__head">
          <h3>
            {selected === null ? 'All apps' : appName(selected)}: {RANGE_LABEL[granularity].toLowerCase()}
          </h3>
          {chartProjects.length > 1 && (
            <ul className="legend">
              {chartProjects.map((p) => (
                <li key={p}>
                  <i className="swatch" style={{ background: colorOf(p) }} />
                  {appName(p)}
                </li>
              ))}
            </ul>
          )}
        </div>
        <CostChart buckets={chartBuckets} projects={chartProjects} colorOf={colorOf} />
        <details className="chart__table">
          <summary>Show as a table</summary>
          <table className="costtable">
            <thead>
              <tr>
                <th scope="col">Period</th>
                <th scope="col">Cost</th>
              </tr>
            </thead>
            <tbody>
              {chartBuckets.map((b) => (
                <tr key={b.key}>
                  <th scope="row">
                    {b.label}
                    {b.partial ? ' (so far)' : ''}
                  </th>
                  <td>{money(b.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>

      <AppCostTable
        summaries={derived.summaries}
        granularity={granularity}
        colorOf={colorOf}
        selected={selected}
        onSelect={setSelected}
      />

      <div className="panelgrid">
        <BreakdownList title="Top services" caption="Last 30 days" rows={services} limit={10} />
        <BreakdownList
          title="Most costly usage"
          caption="Last 30 days, by AWS usage type (the resource kind and region being billed)"
          rows={usage}
          limit={12}
        />
      </div>
    </div>
  );
}
