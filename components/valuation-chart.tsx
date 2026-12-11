"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ValuationPoint } from "@/lib/content";
import { formatMoney } from "@/lib/format";

const kindStyle: Record<ValuationPoint["kind"], { bar: string; legend: string }> = {
  target: { bar: "bg-accent", legend: "Target" },
  scenario: { bar: "bg-fg/25", legend: "Scenario / method" },
  price: { bar: "bg-sky-500/70", legend: "Price at pitch" },
  latest: { bar: "bg-amber-500/80", legend: "Market since" },
};

export function ValuationChart({
  points,
  currency = "$",
}: {
  points: ValuationPoint[];
  currency?: string;
}) {
  const reduce = useReducedMotion();
  const max = Math.max(...points.map((p) => p.value)) * 1.08;
  const kinds = Array.from(new Set(points.map((p) => p.kind)));
  return (
    <figure className="rounded-2xl border border-line bg-card p-6">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-3">
        <span className="font-medium">Valuation snapshot</span>
        <span className="flex flex-wrap gap-3 text-xs text-muted">
          {kinds.map((k) => (
            <span key={k} className="inline-flex items-center gap-1.5">
              <span className={`size-2.5 rounded-sm ${kindStyle[k].bar}`} />
              {kindStyle[k].legend}
            </span>
          ))}
        </span>
      </figcaption>
      <ul className="mt-6 space-y-3">
        {points.map((p, i) => (
          <li key={p.label} className="grid grid-cols-[minmax(0,9rem)_1fr] items-center gap-3 sm:grid-cols-[minmax(0,14rem)_1fr]">
            <span className="truncate text-sm text-muted" title={p.label}>
              {p.label}
            </span>
            <div className="flex items-center gap-2">
              <motion.div
                className={`h-6 rounded-md ${kindStyle[p.kind].bar}`}
                initial={reduce ? false : { width: 0 }}
                whileInView={{ width: `${(p.value / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                style={reduce ? { width: `${(p.value / max) * 100}%` } : undefined}
              />
              <span className="shrink-0 text-sm font-medium tabular-nums">{formatMoney(p.value, currency)}</span>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
