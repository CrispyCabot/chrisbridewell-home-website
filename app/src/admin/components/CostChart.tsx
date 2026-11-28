import { useState } from 'react';
import { appName } from '../apps.js';
import { money, moneyAxis } from '../format.js';
import type { CostChartProps } from './CostChartProps.js';
import { useElementWidth } from './useElementWidth.js';

const HEIGHT = 240;
const MARGIN = { top: 10, right: 8, bottom: 28, left: 52 };
const SEGMENT_GAP = 2;
const RADIUS = 4;
const MIN_LABEL_SPACING = 56;

function niceStep(max: number, ticks: number): number {
  const raw = max / ticks;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / magnitude;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return nice * magnitude;
}

function roundedTop(x: number, y: number, w: number, h: number): string {
  const r = Math.min(RADIUS, w / 2, h);
  return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
}

export function CostChart({ buckets, projects, colorOf }: CostChartProps) {
  const [ref, width] = useElementWidth<HTMLDivElement>(640);
  const [active, setActive] = useState<number | null>(null);

  const plotW = Math.max(width - MARGIN.left - MARGIN.right, 50);
  const plotH = HEIGHT - MARGIN.top - MARGIN.bottom;
  const peak = Math.max(...buckets.map((b) => b.total), 0);
  const step = niceStep(peak > 0 ? peak : 0.01, 4);
  const maxY = Math.max(step * Math.ceil(peak / step), step);
  const ticks = Array.from({ length: Math.round(maxY / step) + 1 }, (_, i) => i * step);

  const slot = plotW / Math.max(buckets.length, 1);
  const barW = Math.max(Math.min(slot * 0.7, 40), 2);
  const labelEvery = Math.max(Math.ceil(MIN_LABEL_SPACING / slot), 1);
  const y = (v: number) => MARGIN.top + plotH - (v / maxY) * plotH;

  const hovered = active === null ? undefined : buckets[active];
  const tooltipLeft = active === null ? 0 : MARGIN.left + slot * (active + 0.5);

  return (
    <div className="chart" ref={ref} onMouseLeave={() => setActive(null)}>
      <svg width={width} height={HEIGHT} role="img" aria-label="Cost over time, stacked by app">
        {ticks.map((t) => (
          <g key={t}>
            <line className="chart__grid" x1={MARGIN.left} x2={MARGIN.left + plotW} y1={y(t)} y2={y(t)} />
            <text className="chart__axis" x={MARGIN.left - 8} y={y(t)} dy="0.32em" textAnchor="end">
              {moneyAxis(t)}
            </text>
          </g>
        ))}

        {buckets.map((bucket, i) => {
          const x = MARGIN.left + slot * i + (slot - barW) / 2;
          const segments = projects
            .map((p) => ({ project: p, value: bucket.byProject[p] ?? 0 }))
            .filter((s) => s.value > 0);
          let base = 0;
          return (
            <g key={bucket.key} opacity={active === null || active === i ? 1 : 0.45}>
              {segments.map((s, j) => {
                const top = y(base + s.value);
                const bottom = y(base);
                base += s.value;
                const isTop = j === segments.length - 1;
                const h = Math.max(bottom - top - (j > 0 ? SEGMENT_GAP : 0), 0.5);
                return isTop ? (
                  <path key={s.project} d={roundedTop(x, top, barW, h)} fill={colorOf(s.project)} />
                ) : (
                  <rect key={s.project} x={x} y={top} width={barW} height={h} fill={colorOf(s.project)} />
                );
              })}
              {i % labelEvery === 0 && (
                <text className="chart__axis" x={x + barW / 2} y={HEIGHT - 8} textAnchor="middle">
                  {bucket.label}
                </text>
              )}
              <rect
                className="chart__hit"
                x={MARGIN.left + slot * i}
                y={MARGIN.top}
                width={slot}
                height={plotH}
                tabIndex={0}
                aria-label={`${bucket.label}: ${money(bucket.total)}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
              />
            </g>
          );
        })}
        <line className="chart__baseline" x1={MARGIN.left} x2={MARGIN.left + plotW} y1={y(0)} y2={y(0)} />
      </svg>

      {hovered !== undefined && (
        <div
          className="chart__tooltip"
          style={tooltipLeft > width / 2 ? { right: width - tooltipLeft + 12 } : { left: tooltipLeft + 12 }}
        >
          <strong>
            {hovered.label}
            {hovered.partial ? ' (so far)' : ''}
          </strong>
          <span className="chart__tooltip-total">{money(hovered.total)}</span>
          {projects
            .filter((p) => (hovered.byProject[p] ?? 0) > 0)
            .sort((a, b) => (hovered.byProject[b] ?? 0) - (hovered.byProject[a] ?? 0))
            .map((p) => (
              <span key={p} className="chart__tooltip-row">
                <i className="swatch" style={{ background: colorOf(p) }} />
                {appName(p)}
                <span>{money(hovered.byProject[p] ?? 0)}</span>
              </span>
            ))}
        </div>
      )}
    </div>
  );
}
