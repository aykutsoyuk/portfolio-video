import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Aykut Soyuk.",
};

const socials = [
  { name: "Email", handle: "aykutsoyuk@gmail.com", href: "mailto:aykutsoyuk@gmail.com" },
  { name: "Instagram", handle: "@aykutsoyuk", href: "https://www.instagram.com/aykutsoyuk/" },
  { name: "TikTok", handle: "@soyukaykut", href: "https://www.tiktok.com/@soyukaykut" },
  { name: "YouTube", handle: "@BiDeBuVarVlog", href: "https://www.youtube.com/@BiDeBuVarVlog" },
  { name: "LinkedIn", handle: "Aykut Soyuk", href: "https://www.linkedin.com/in/aykutsoyuk/" },
];

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <header className="mb-16">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted mb-6">
          Contact
        </p>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight">
          Let&apos;s make
          <br />
          <span className="text-muted">something together.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-muted leading-relaxed">
          Open to collaborations, brand work, and interesting commissions.
          Easiest way to reach me is by email — replies usually within a day.
        </p>
      </header>

      <ul className="divide-y divide-border/60 border-y border-border/60">
        {socials.map((social) => (
          <li key={social.name}>
            <a
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-between gap-4 py-5 hover:px-2 transition-all"
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted w-28">
                {social.name}
              </span>
              <span className="flex-1 text-base sm:text-lg">{social.handle}</span>
              <span
                aria-hidden
                className="text-muted group-hover:text-foreground group-hover:translate-x-1 transition-all"
              >
                &rarr;
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
