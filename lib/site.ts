// Edit this file to change your name, links and headline numbers.
// Anything that starts with "[PLACEHOLDER" is shown on the site as a dashed badge
// so it's easy to spot. Empty links ("") are hidden or shown as "coming soon".

export const site = {
  name: "Koh Wen Yu",
  shortName: "Wen Yu",
  positioning: "Finance × Tech",
  tagline:
    "I pitch stocks with my own models, build AI and data systems, and check every call against what happened next.",
  education: "[PLACEHOLDER: university, degree, expected graduation]",
  location: "Singapore",
  url: "https://personal-portfolio.vercel.app", // [PLACEHOLDER: update after your first Vercel deploy]

  // Links: leave "" to hide or show as "coming soon".
  resume: "", // e.g. "/resume.pdf" after adding public/resume.pdf
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
  github: "https://github.com/salmon0328",
  email: "", // e.g. "you@example.com"
  photo: "", // e.g. "/photo.jpg" after adding public/photo.jpg

  about: [
    "I'm a student working where markets meet software. On the finance side I write long and short equity pitches with my own models, and I go back afterwards to check what actually happened, including where I was wrong.",
    "On the tech side I've built game-testing AI agents as an intern at Tencent, a replica of Singapore's electricity market for a battery-bidding hackathon, and an explainable AI study companion that placed top 10 at Deep Learning Week.",
    "[PLACEHOLDER: one line on what you're looking for, e.g. Summer 2027 internships in equity research, investment banking or quant.]",
  ],

  stats: [
    { value: "4", label: "Stock & macro pitches, each with a post-mortem" },
    { value: "3", label: "Hackathon projects" },
    { value: "Top 10", label: "Microsoft track, Deep Learning Week 2026" },
    { value: "+80%", label: "VEEV move to its high after our Buy call" },
  ],
};

export const isPlaceholder = (s?: string) => !!s && s.trim().startsWith("[PLACEHOLDER");
