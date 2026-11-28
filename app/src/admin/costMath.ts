import type { AppCostSummary } from './AppCostSummary.js';
import { adminApps, UNTAGGED } from './apps.js';
import type { CostBucket } from './CostBucket.js';
import type { CostSnapshot } from './CostSnapshot.js';
import type { Granularity } from './Granularity.js';
import type { ServiceCost } from './ServiceCost.js';

const AVERAGE_WINDOW_DAYS = 30;
const DAY_BUCKETS = 30;
const MONTH_BUCKETS = 12;

export const PERIOD_DAYS: Record<Granularity, number> = { day: 1, month: 365.25 / 12, year: 365.25 };

function parse(date: string): Date {
  return new Date(`${date}T00:00:00Z`);
}

function iso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function daysInMonth(date: Date): number {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
}

/** Cost Explorer works in UTC, and the snapshot's end is exclusive. */
export function snapshotToday(snapshot: CostSnapshot): Date {
  return addDays(parse(snapshot.end), -1);
}

function sumDay(snapshot: CostSnapshot, date: string, project: string | null): Record<string, number> {
  const day = snapshot.daily[date] ?? {};
  const out: Record<string, number> = {};
  for (const [p, services] of Object.entries(day)) {
    if (project !== null && p !== project) continue;
    out[p] = Object.values(services).reduce((a, b) => a + b, 0);
  }
  return out;
}

function sumRange(snapshot: CostSnapshot, from: Date, toExclusive: Date, project: string | null): Record<string, number> {
  const out: Record<string, number> = {};
  for (let d = from; d < toExclusive; d = addDays(d, 1)) {
    for (const [p, amount] of Object.entries(sumDay(snapshot, iso(d), project))) {
      out[p] = (out[p] ?? 0) + amount;
    }
  }
  return out;
}

function total(byProject: Record<string, number>): number {
  return Object.values(byProject).reduce((a, b) => a + b, 0);
}

export function projectsIn(snapshot: CostSnapshot): string[] {
  const found = new Set<string>();
  for (const day of Object.values(snapshot.daily)) for (const p of Object.keys(day)) found.add(p);
  for (const app of adminApps) found.add(app.project);
  const rank = (p: string) => {
    if (p === UNTAGGED) return Number.MAX_SAFE_INTEGER;
    const i = adminApps.findIndex((a) => a.project === p);
    return i >= 0 ? i : adminApps.length;
  };
  return [...found].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}

export function buckets(snapshot: CostSnapshot, granularity: Granularity, project: string | null): CostBucket[] {
  const today = snapshotToday(snapshot);
  const start = parse(snapshot.start);
  const make = (key: string, label: string, from: Date, to: Date): CostBucket => {
    const clippedFrom = from < start ? start : from;
    const byProject = sumRange(snapshot, clippedFrom, to, project);
    return { key, label, byProject, total: total(byProject), partial: to > today };
  };

  if (granularity === 'day') {
    return Array.from({ length: DAY_BUCKETS }, (_, i) => {
      const day = addDays(today, i - DAY_BUCKETS + 1);
      const label = day.toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' });
      return make(iso(day), label, day, addDays(day, 1));
    });
  }

  if (granularity === 'month') {
    return Array.from({ length: MONTH_BUCKETS }, (_, i) => {
      const from = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - MONTH_BUCKETS + 1 + i, 1));
      const to = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth() + 1, 1));
      const label = from.toLocaleDateString(undefined, { month: 'short', year: '2-digit', timeZone: 'UTC' });
      return make(iso(from).slice(0, 7), label, from, to);
    }).filter((b) => b.key >= snapshot.start.slice(0, 7));
  }

  const years: CostBucket[] = [];
  for (let y = start.getUTCFullYear(); y <= today.getUTCFullYear(); y++) {
    years.push(make(String(y), String(y), new Date(Date.UTC(y, 0, 1)), new Date(Date.UTC(y + 1, 0, 1))));
  }
  return years;
}

export function summaries(snapshot: CostSnapshot): AppCostSummary[] {
  const today = snapshotToday(snapshot);
  const windowStart = addDays(today, -AVERAGE_WINDOW_DAYS);
  const monthStart = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1));
  const lastMonthStart = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - 1, 1));
  const daysLeft = daysInMonth(today) - today.getUTCDate();

  // Today is still filling in, so the average uses the 30 complete days before it.
  const last30 = sumRange(snapshot, windowStart, today, null);
  const mtd = sumRange(snapshot, monthStart, addDays(today, 1), null);
  const lastMonth = sumRange(snapshot, lastMonthStart, monthStart, null);

  return projectsIn(snapshot).map((project) => {
    const averagePerDay = (last30[project] ?? 0) / AVERAGE_WINDOW_DAYS;
    const monthToDate = mtd[project] ?? 0;
    return {
      project,
      averagePerDay,
      monthToDate,
      lastMonth: lastMonth[project] ?? 0,
      projectedMonth: monthToDate + averagePerDay * daysLeft,
      last30Days: last30[project] ?? 0,
    };
  });
}

export function serviceCosts(snapshot: CostSnapshot, project: string | null): ServiceCost[] {
  const today = snapshotToday(snapshot);
  const totals = new Map<string, number>();
  for (let d = addDays(today, -AVERAGE_WINDOW_DAYS + 1); d <= today; d = addDays(d, 1)) {
    for (const [p, services] of Object.entries(snapshot.daily[iso(d)] ?? {})) {
      if (project !== null && p !== project) continue;
      for (const [service, amount] of Object.entries(services)) {
        totals.set(service, (totals.get(service) ?? 0) + amount);
      }
    }
  }
  return [...totals.entries()]
    .map(([service, amount]) => ({ service, amount }))
    .filter((s) => s.amount > 0)
    .sort((a, b) => b.amount - a.amount);
}

export function nextMonthDays(snapshot: CostSnapshot): number {
  const today = snapshotToday(snapshot);
  return daysInMonth(new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1, 1)));
}
