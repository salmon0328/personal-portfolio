import Link from "next/link";
import { site } from "@/lib/site";
import { getExperience, getPitches, getProjects } from "@/lib/content";
import { Reveal } from "@/components/reveal";
import { Arrow, ButtonLink, Section, Tag, Text } from "@/components/ui";
import { PitchCard, ProjectCard } from "@/components/cards";

function Links({ primaryResume = true }: { primaryResume?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href={site.resume || undefined} primary={primaryResume} external>
        Resume
      </ButtonLink>
      <ButtonLink href={site.linkedin || undefined}>LinkedIn</ButtonLink>
      <ButtonLink href={site.github || undefined}>GitHub</ButtonLink>
      <ButtonLink href={site.email ? `mailto:${site.email}` : undefined}>Email</ButtonLink>
    </div>
  );
}

function builtHighlights(body: string) {
  return Array.from(body.matchAll(/^- \*\*(.+?):\*\*/gm)).map((m) => m[1]);
}

export default function Home() {
  const pitches = getPitches();
  const projects = getProjects();
  const experience = getExperience();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        />
        <div className="relative mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-20 pt-20 sm:pt-32 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-sm">
                <span className="size-1.5 rounded-full bg-accent" />
                {site.positioning}
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-7xl">{site.name}</h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 text-lg text-muted sm:text-xl">{site.tagline}</p>
            </Reveal>
            <Reveal delay={0.24} className="mt-8">
              <Links />
            </Reveal>
          </div>
          <Reveal delay={0.2} className="shrink-0">
            {site.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={site.photo}
                alt={site.name}
                className="size-40 rounded-3xl object-cover shadow-xl sm:size-52"
              />
            ) : (
              <div className="grid size-40 place-items-center rounded-3xl border border-dashed border-line bg-card text-center text-xs text-muted sm:size-52">
                <span>
                  <span className="block text-4xl font-semibold text-fg/80">KWY</span>
                  Photo coming soon
                </span>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* About */}
      <Section id="about" eyebrow="About" title="Markets, models and machines">
        <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
          <Reveal className="space-y-4 text-lg leading-relaxed text-muted">
            {site.about.map((para) => (
              <p key={para}>
                <Text>{para}</Text>
              </p>
            ))}
            <p className="text-base">
              <Text>{site.education}</Text>
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {site.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-line bg-card p-5">
                  <div className="text-3xl font-semibold tracking-tight text-accent">{s.value}</div>
                  <div className="mt-2 text-sm text-muted">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" eyebrow="Experience" title="Where I've worked">
        <ol className="relative border-l border-line pl-8">
          {experience.map((e) => (
            <li key={e.slug} className="relative pb-4">
              <span className="absolute -left-[37px] top-1.5 size-2.5 rounded-full bg-accent ring-4 ring-bg" />
              <Reveal>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {e.role} · {e.title}
                  </h3>
                  <span className="text-sm text-muted">{e.date}</span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {e.team} · <Text>{e.location}</Text>
                </p>
                <p className="mt-4 max-w-2xl">{e.summary}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {builtHighlights(e.body).map((h) => (
                    <li key={h} className="flex gap-2 text-sm text-muted">
                      <span className="text-accent">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {e.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                <Link
                  href={`/experience/${e.slug}`}
                  className="group mt-5 inline-flex gap-1 text-sm font-medium text-accent"
                >
                  What I built <Arrow />
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Pitches */}
      <Section
        id="pitches"
        eyebrow="Stock pitches"
        title="Calls I made, and how they played out"
        intro="Each pitch has the thesis, a valuation snapshot, the full deck and model, and an honest look at what happened next."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {pitches.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <PitchCard p={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section
        id="projects"
        eyebrow="Hackathons & projects"
        title="Things I've built"
        intro="The problem, what we built, my part, and what I'd do differently."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Contact" title="Let's talk">
        <Reveal>
          <div className="rounded-3xl border border-line bg-card p-8 sm:p-12">
            <p className="max-w-xl text-lg text-muted">
              I&apos;m looking for internships where I can combine financial analysis with building software. The
              fastest way to reach me is email or LinkedIn.
            </p>
            <div className="mt-8">
              <Links />
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
