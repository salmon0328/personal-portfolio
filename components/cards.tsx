import Link from "next/link";
import type { Pitch, Project } from "@/lib/content";
import { formatMoney, upside } from "@/lib/content";
import { Arrow, CallBadge, OutcomeDot, Tag, Text } from "./ui";

const cardCls =
  "group flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-fg/20 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/40";

export function PitchCard({ p }: { p: Pitch }) {
  const up = upside(p);
  return (
    <Link href={`/pitches/${p.slug}`} className={cardCls}>
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs tracking-wide text-muted">{p.ticker}</span>
        <CallBadge call={p.call} />
      </div>
      <h3 className="mt-3 text-xl font-semibold tracking-tight">{p.title}</h3>
      <p className="mt-2 text-sm text-muted">{p.summary}</p>
      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm">
        <div>
          <dt className="text-xs text-muted">{p.targetLabel ?? "Target"}</dt>
          <dd className="mt-0.5 font-medium tabular-nums">
            {p.targetDisplay ??
              (p.target ? formatMoney(p.target, p.currency) : "")}
            {up !== undefined && (
              <span className="ml-1.5 text-xs text-muted">
                ({up > 0 ? "+" : ""}
                {up.toFixed(0)}%)
              </span>
            )}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Pitched</dt>
          <dd className="mt-0.5 font-medium">{p.date}</dd>
        </div>
      </dl>
      <p className="mt-4 flex gap-2 text-sm">
        <OutcomeDot tone={p.outcomeTone} />
        <span className="text-muted">{p.outcome}</span>
      </p>
      <span className="mt-auto pt-6 text-sm font-medium text-accent">
        Read the case <Arrow />
      </span>
    </Link>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}`} className={cardCls}>
      <span className="text-xs text-muted">{p.date}</span>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">{p.title}</h3>
      <p className="mt-2 text-sm font-medium text-accent">{p.highlight}</p>
      <p className="mt-3 text-sm text-muted">{p.summary}</p>
      <p className="mt-4 text-sm">
        <span className="text-muted">My role: </span>
        <Text>{p.role}</Text>
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <span className="mt-auto pt-6 text-sm font-medium text-accent">
        Problem, solution, results <Arrow />
      </span>
    </Link>
  );
}
