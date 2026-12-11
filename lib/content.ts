import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = path.join(process.cwd(), "content");

export { formatMoney, upside } from "./format";

export type ValuationPoint = {
  label: string;
  value: number;
  kind: "price" | "target" | "scenario" | "latest";
};

export type Pitch = {
  slug: string;
  title: string;
  ticker: string;
  call: string;
  order: number;
  date: string;
  event: string;
  team: string;
  role: string;
  currency?: string;
  priceAtPitch?: number;
  target?: number;
  targetNote?: string;
  targetLabel?: string;
  targetDisplay?: string;
  horizon: string;
  outcome: string;
  outcomeTone: "good" | "bad" | "mixed";
  summary: string;
  deck?: string;
  model?: string;
  valuation?: ValuationPoint[];
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  order: number;
  date: string;
  team: string;
  role: string;
  highlight: string;
  summary: string;
  tags: string[];
  github?: string;
  codeNote?: string;
  demo?: string;
  body: string;
};

export type Experience = {
  slug: string;
  title: string;
  role: string;
  team: string;
  date: string;
  location: string;
  summary: string;
  tags: string[];
  body: string;
};

function readDir<T>(dir: string): T[] {
  const full = path.join(root, dir);
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(full, file), "utf8"));
      return { slug: file.replace(/\.mdx?$/, ""), ...data, body: content } as T;
    });
}

const byOrder = <T extends { order?: number }>(a: T, b: T) => (a.order ?? 99) - (b.order ?? 99);

export const getPitches = () => readDir<Pitch>("pitches").sort(byOrder);
export const getPitch = (slug: string) => getPitches().find((p) => p.slug === slug);
export const getProjects = () => readDir<Project>("projects").sort(byOrder);
export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);
export const getExperience = () => readDir<Experience>("experience");
export const getExperienceItem = (slug: string) => getExperience().find((e) => e.slug === slug);

