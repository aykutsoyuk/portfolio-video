import Link from "next/link";

export default function Home() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-32 sm:py-40">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted mb-8">
        Video Editor &middot; Braga
      </p>
      <h1 className="text-5xl sm:text-7xl md:text-8xl font-semibold tracking-tight leading-[0.95] max-w-4xl">
        Creating videos that
        <br />
        feel <span className="text-muted">easy to watch.</span>
      </h1>
      <p className="mt-10 max-w-xl text-lg sm:text-xl text-muted leading-relaxed">
        Creator-focused video editing for YouTube, short-form content, and AI-powered ads, built around storytelling, pacing, and retention.
      </p>
      <div className="mt-12 flex flex-col sm:flex-row gap-4">
        <Link
          href="/work"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          See the work
          <span aria-hidden>&rarr;</span>
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-foreground transition-colors"
        >
          Get in touch
        </Link>
      </div>
    </section>
  );
}
