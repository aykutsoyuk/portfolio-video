import type { Metadata } from "next";
import RadarChart from "../components/RadarChart";
import { link } from "fs";

export const metadata: Metadata = {
  title: "About",
  description: "Background, skills, and resume.",
};

const skillGroups = [
  {
    title: "Video Editing & AI Tools",
    skills: [
      { name: "Final Cut Pro", value: 10 },
      { name: "Premiere Pro", value: 7 },
      { name: "Adobe Photoshop", value: 10 },
      { name: "After Effects", value: 5 },
      { name: "CapCut", value: 8 },
      { name: "Veo3", value: 7 },
      { name: "Midjourney", value: 6 },
      { name: "ElevenLabs", value: 9 },
      { name: "Figma", value: 7 },
      { name: "ChatGPT", value: 10 },
      { name: "VidIQ", value: 8 },
      { name: "Claude", value: 10 },
    ],
  },
  {
    title: "Content Creation & Production",
    skills: [
      { name: "Long-form narrative", value: 7 },
      { name: "Short-form hooks", value: 9 },
      { name: "Pacing & rhythm", value: 9 },
      { name: "Scriptwriting", value: 7 },
      { name: "Directing", value: 10 },
      { name: "Cinematography", value: 10 },
      { name: "Color grading", value: 6 },
      { name: "Sound design", value: 7 },
    ],
  },
];

const timeline = [
  { year: "2022 – Present", company: 'YouTube - @bidebuvarvlog', role: "Content Creator & Video Editor", link:'https://www.youtube.com/@BiDeBuVarVlog' },
  { year: "2022 - Present", company: 'Instagram - @aykutsoyuk', role: "Content Creator & Video Editor", link:'https://www.instagram.com/aykutsoyuk/' },
  { year: "2022 - Present", company: 'Instagram - @betulcevgensoyuk', role: "Content Creator & Video Editor", link:'https://www.instagram.com/betulcevgensoyuk/' },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <header className="mb-16">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted mb-6">
          About
        </p>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight">
          Background & Skill Set
        </h1>
      </header>

      <div className="prose-invert max-w-none mb-16">
        <p className="text-lg sm:text-xl text-muted leading-relaxed">
          I’m a video editor and content creator focused on storytelling, audience retention, and social-first editing.
          <br />Over the last few years, I’ve been creating content for my own YouTube and Instagram channels, which gave me a much deeper understanding of how people actually watch content online. Through that process, I became interested not only in editing itself, but in pacing, hooks, emotional flow, and the small details that keep viewers engaged.
          <br />My background combines content creation, software development, and performing arts, which naturally shaped the way I approach editing today — balancing creativity, structure, rhythm, and audience psychology.
          <br />I mainly work on short-form content, YouTube videos, and AI-powered ad creatives, always focusing on making videos feel dynamic, natural, and easy to watch.
        </p>
      </div>

      <div className="mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {skillGroups.map((group) => (
            <div key={group.title} className="flex flex-col items-center">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-6">
                {group.title}
              </h3>
              <div className="w-full max-w-[360px] text-foreground">
                <RadarChart skills={group.skills} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-20">
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-6">
          Experience
        </h2>
        <ul className="divide-y divide-border/60 border-y border-border/60">
          {timeline.map((item, id) => (
            <li
              key={id}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-4"
            >
              <span className="text-base">{item.company}</span>
              <span className="text-base">{item.role}</span>
              <a rel="stylesheet" href={item.link} target="_blank" className="text-blue-500 hover:underline">
                View Profile
              </a>
              <span className="font-mono text-xs text-muted">{item.year}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href="/resume.pdf"
        download
        className="inline-flex items-center gap-3 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
      >
        Download resume (PDF)
        <span aria-hidden>&darr;</span>
      </a>
      <p className="mt-3 text-xs text-muted">
        Resume last updated: May 2026
      </p>
    </section>
  );
}
