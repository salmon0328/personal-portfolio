# Koh Wen Yu · portfolio

Next.js (App Router) + Tailwind CSS v4 + Framer Motion + Lenis, with light/dark mode. Deployed on Vercel: every push to `main` redeploys.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check
```

## Where things live

| What | Where |
| --- | --- |
| Name, tagline, links (resume, LinkedIn, GitHub, email, photo), About text, stats strip | `lib/site.ts` |
| Stock pitches (one file each) | `content/pitches/*.md` |
| Hackathon projects (one file each) | `content/projects/*.md` |
| Experience timeline | `content/experience/*.md` |
| Deck PDFs / Excel models | `public/decks/`, `public/models/` |
| Resume PDF / photo | `public/resume.pdf`, `public/photo.jpg` (then set the path in `lib/site.ts`) |

## Adding a new pitch or project

Copy an existing file in `content/pitches/` or `content/projects/`, change the frontmatter at the top, and write the body in Markdown (tables work). The file name becomes the URL, e.g. `content/pitches/nvda-buy.md` → `/pitches/nvda-buy`. Use `order` to sort cards.

Pitch frontmatter supports a `valuation` list for the bar chart. Each point has `label`, `value` and `kind` (`target`, `scenario`, `price` or `latest`).

Project frontmatter: set `github` to a public repo link and `demo` to a YouTube, Loom or `.mp4` link to embed a walkthrough.

## Placeholders

Any text starting with `[PLACEHOLDER: ...]` shows on the site as a dashed amber "To add" badge. Empty links show as "(soon)". Search for `PLACEHOLDER` to find them all.

## Never publish

Broker / sell-side reports, EMA BESS data or code, Tencent internal details, third-party-branded decks, or any `.pptx` source files.
