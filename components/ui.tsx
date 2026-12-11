import Link from "next/link";
import { isPlaceholder } from "@/lib/site";
import { Reveal } from "./reveal";

/** Renders text, or a dashed badge if the text is a [PLACEHOLDER: ...]. */
export function Text({ children }: { children?: string }) {
  if (!children) return null;
  if (isPlaceholder(children)) {
    return (
      <span className="inline-block rounded-md border border-dashed border-amber-500/60 bg-amber-500/10 px-1.5 py-0.5 text-[0.85em] text-amber-700 dark:text-amber-300">
        {children.replace(/^\[PLACEHOLDER:\s*/, "To add: ").replace(/\]$/, "")}
      </span>
    );
  }
  return <>{children}</>;
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <Reveal>
        <p className="text-sm font-medium tracking-wide text-accent">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-muted">{intro}</p>}
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  primary,
  download,
  external,
}: {
  href?: string;
  children: React.ReactNode;
  primary?: boolean;
  download?: boolean;
  external?: boolean;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition duration-200";
  if (!href) {
    return (
      <span
        title="Coming soon"
        className={`${base} cursor-not-allowed border border-dashed border-line text-muted/70`}
      >
        {children}
        <span className="text-xs">(soon)</span>
      </span>
    );
  }
  const cls = primary
    ? `${base} bg-fg text-bg hover:-translate-y-0.5 hover:shadow-lg`
    : `${base} border border-line hover:-translate-y-0.5 hover:border-fg/30 hover:shadow-sm`;
  const isExternal = external ?? /^(https?:|mailto:)/.test(href);
  if (isExternal || download) {
    return (
      <a
        href={href}
        className={cls}
        download={download || undefined}
        target={isExternal && !href.startsWith("mailto:") ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{children}</span>
  );
}

export function CallBadge({ call }: { call: string }) {
  const c = call.toLowerCase();
  const tone = c.startsWith("short")
    ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
    : c.startsWith("long") || c.startsWith("buy")
      ? "bg-accent-soft text-accent"
      : "bg-sky-500/10 text-sky-600 dark:text-sky-400";
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>{call}</span>;
}

export function OutcomeDot({ tone }: { tone: "good" | "bad" | "mixed" }) {
  const color = tone === "good" ? "bg-emerald-500" : tone === "bad" ? "bg-rose-500" : "bg-amber-500";
  return <span className={`mt-1.5 inline-block size-2 shrink-0 rounded-full ${color}`} />;
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
      <span className="transition group-hover:-translate-x-0.5">←</span> {label}
    </Link>
  );
}

export function Arrow() {
  return <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>;
}
