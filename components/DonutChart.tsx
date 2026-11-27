"use client";

import { useState } from "react";

// Donut (pie with the total in the middle) for a part-to-whole split of up to 6 parts. Identity never rests on color
// alone: the legend beside it lists every part with its count and share (it doubles as the table view), and each
// slice has a hover tooltip. Slices are separated by a 2px surface-colored gap.
export interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

const SIZE = 168;
const STROKE = 26;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;
const GAP = 2; // px of surface between slices, along the ring

export default function DonutChart({ title, subtitle, slices, centerLabel, empty }: { title: string; subtitle?: string; slices: DonutSlice[]; centerLabel: string; empty: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const shown = slices.filter((s) => s.value > 0);
  const total = shown.reduce((sum, s) => sum + s.value, 0);
  const pct = (v: number) => (total ? Math.round((v / total) * 100) : 0);

  // Each slice starts where the previous ones end (cumulative share of the ring).
  const arcs = shown.map((s, i) => {
    const len = (s.value / total) * C;
    const offset = (shown.slice(0, i).reduce((sum, p) => sum + p.value, 0) / total) * C;
    return { ...s, dash: Math.max(0, len - (shown.length > 1 ? GAP : 0)), offset };
  });
  const active = hover !== null ? arcs[hover] : null;

  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-fg/10 bg-surface p-6">
      <header className="flex flex-col gap-1">
        <h3 className="t-title">{title}</h3>
        {subtitle && <p className="t-caption text-fg/55">{subtitle}</p>}
      </header>
      {total === 0 ? (
        <p className="t-small text-fg/60">{empty}</p>
      ) : (
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
          <div className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width={SIZE} height={SIZE} role="img" aria-label={`${title}: ${shown.map((s) => `${s.label} ${s.value}`).join(", ")}`} className="-rotate-90">
              <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" stroke="currentColor" strokeOpacity={0.06} strokeWidth={STROKE} />
              {arcs.map((a, i) => (
                <circle
                  key={a.label}
                  cx={SIZE / 2}
                  cy={SIZE / 2}
                  r={R}
                  fill="none"
                  stroke={a.color}
                  strokeWidth={hover === i ? STROKE + 4 : STROKE}
                  strokeDasharray={`${a.dash} ${C - a.dash}`}
                  strokeDashoffset={-a.offset}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  className="cursor-default transition-[stroke-width] duration-150"
                />
              ))}
            </svg>
            {/* Center: the total, or the hovered slice (tooltip) */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-inter-display text-[1.75rem] leading-none font-semibold tracking-[-0.025em] tabular-nums">{active ? active.value : total}</span>
              <span className="t-caption mt-1 max-w-[6.5rem] text-fg/60">{active ? `${active.label} · ${pct(active.value)}%` : centerLabel}</span>
            </div>
          </div>
          <ul className="flex w-full flex-col gap-2">
            {arcs.map((a, i) => (
              <li
                key={a.label}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                className={`t-small flex items-center gap-3 rounded-lg px-2 py-1 transition-colors ${hover === i ? "bg-fg/5" : ""}`}
              >
                <span aria-hidden className="size-3 shrink-0 rounded-[3px]" style={{ background: a.color }} />
                <span className="min-w-0 flex-1 truncate">{a.label}</span>
                <span className="tabular-nums font-semibold">{a.value}</span>
                <span className="w-10 text-right tabular-nums text-fg/55">{pct(a.value)}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
