import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatMoney, getPitch, getPitches, upside } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { BackLink, ButtonLink, CallBadge, OutcomeDot, Text } from "@/components/ui";
import { Markdown } from "@/components/markdown";
import { ValuationChart } from "@/components/valuation-chart";
import { DeckViewer } from "@/components/deck-viewer";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPitches().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPitch((await params).slug);
  return p ? { title: `${p.title} (${p.call})`, description: p.summary } : {};
}

export default async function PitchPage({ params }: Props) {
  const p = getPitch((await params).slug);
  if (!p) notFound();
  const up = upside(p);

  const facts: { label: string; value: React.ReactNode }[] = [
    {
      label: p.targetLabel ?? "Target",
      value:
        p.targetDisplay ??
        `${p.target ? formatMoney(p.target, p.currency) : ""}${up !== undefined ? ` (${up > 0 ? "+" : ""}${up.toFixed(0)}%)` : ""}`,
    },
    ...(p.priceAtPitch ? [{ label: "Price at pitch", value: formatMoney(p.priceAtPitch, p.currency) }] : []),
    { label: "Horizon", value: p.horizon },
    { label: "Pitched", value: `${p.date} · ${p.event}` },
    { label: "Team", value: p.team },
    { label: "My role", value: <Text>{p.role}</Text> },
  ];

  return (
    <article className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <BackLink href="/#pitches" label="All pitches" />
      <Reveal>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-muted">{p.ticker}</span>
          <CallBadge call={p.call} />
        </div>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{p.summary}</p>
      </Reveal>

      <Reveal delay={0.1}>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="bg-card p-4">
              <dt className="text-xs text-muted">{f.label}</dt>
              <dd className="mt-1 text-sm font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
        {p.targetNote && <p className="mt-3 text-xs text-muted">{p.targetNote}</p>}
        <p className="mt-6 flex gap-2 rounded-xl bg-card p-4 text-sm ring-1 ring-line">
          <OutcomeDot tone={p.outcomeTone} />
          <span>
            <span className="font-medium">Outcome: </span>
            <span className="text-muted">{p.outcome}</span>
          </span>
        </p>
      </Reveal>

      {p.valuation && p.valuation.length > 0 && (
        <Reveal className="mt-10">
          <ValuationChart points={p.valuation} currency={p.currency} />
        </Reveal>
      )}

      {(p.deck || p.model) && (
        <Reveal className="mt-8 flex flex-wrap gap-3">
          {p.deck && (
            <ButtonLink href={p.deck} primary download>
              Download deck (PDF)
            </ButtonLink>
          )}
          {p.model && (
            <ButtonLink href={p.model} download>
              Download model (Excel)
            </ButtonLink>
          )}
        </Reveal>
      )}

      <Reveal className="mt-12">
        <Markdown>{p.body}</Markdown>
      </Reveal>

      {p.deck ? (
        <Reveal className="mt-16">
          <h2 className="mb-4 text-2xl font-semibold tracking-tight">The deck</h2>
          <DeckViewer src={p.deck} title={`${p.title} pitch deck`} />
        </Reveal>
      ) : (
        <p className="mt-16 rounded-xl border border-dashed border-line p-4 text-sm text-muted">
          Deck coming soon.
        </p>
      )}
    </article>
  );
}
