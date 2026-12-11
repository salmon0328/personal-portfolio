import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getExperience, getExperienceItem } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { BackLink, Tag, Text } from "@/components/ui";
import { Markdown } from "@/components/markdown";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getExperience().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = getExperienceItem((await params).slug);
  return e ? { title: `${e.role}, ${e.title}`, description: e.summary } : {};
}

export default async function ExperiencePage({ params }: Props) {
  const e = getExperienceItem((await params).slug);
  if (!e) notFound();
  return (
    <article className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <BackLink href="/#experience" label="Experience" />
      <Reveal>
        <p className="mt-8 text-sm text-muted">
          {e.date} · <Text>{e.location}</Text>
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{e.title}</h1>
        <p className="mt-3 text-lg font-medium text-accent">
          {e.role} · {e.team}
        </p>
        <p className="mt-4 max-w-2xl text-lg text-muted">{e.summary}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {e.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </Reveal>
      <Reveal className="mt-12">
        <Markdown>{e.body}</Markdown>
      </Reveal>
    </article>
  );
}
