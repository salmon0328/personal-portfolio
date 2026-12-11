import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { BackLink, ButtonLink, Tag, Text } from "@/components/ui";
import { Markdown } from "@/components/markdown";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

function isVideoFile(url: string) {
  return /\.(mp4|webm|mov)$/i.test(url);
}

function embedUrl(url: string) {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const loom = url.match(/loom\.com\/share\/([\w]+)/);
  if (loom) return `https://www.loom.com/embed/${loom[1]}`;
  return url;
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  return (
    <article className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <BackLink href="/#projects" label="All projects" />
      <Reveal>
        <p className="mt-8 text-sm text-muted">{p.date}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-4 text-lg font-medium text-accent">{p.highlight}</p>
        <p className="mt-4 max-w-2xl text-lg text-muted">{p.summary}</p>
      </Reveal>

      <Reveal delay={0.1}>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          <div className="bg-card p-4">
            <dt className="text-xs text-muted">Team</dt>
            <dd className="mt-1 text-sm font-medium">{p.team}</dd>
          </div>
          <div className="bg-card p-4">
            <dt className="text-xs text-muted">My role</dt>
            <dd className="mt-1 text-sm font-medium">
              <Text>{p.role}</Text>
            </dd>
          </div>
        </dl>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {p.github && (
            <ButtonLink href={p.github} primary>
              View code on GitHub
            </ButtonLink>
          )}
          {p.codeNote && (
            <span className="text-sm text-muted">
              <Text>{p.codeNote}</Text>
            </span>
          )}
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight">Demo / walkthrough</h2>
        {p.demo ? (
          <div className="aspect-video overflow-hidden rounded-2xl border border-line bg-card">
            {isVideoFile(p.demo) ? (
              <video src={p.demo} controls className="size-full" />
            ) : (
              <iframe
                src={embedUrl(p.demo)}
                title={`${p.title} demo`}
                allowFullScreen
                className="size-full"
              />
            )}
          </div>
        ) : (
          <div className="grid aspect-video place-items-center rounded-2xl border border-dashed border-line bg-card text-sm text-muted">
            Demo video coming soon
          </div>
        )}
      </Reveal>

      <Reveal className="mt-12">
        <Markdown>{p.body}</Markdown>
      </Reveal>
    </article>
  );
}
