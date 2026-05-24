export default function Footer() {
  return (
    <footer className="border-t border-border/60 mt-32">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} Aykut Soyuk. All rights reserved.</p>
        <p className="font-mono text-xs uppercase tracking-widest">
          Video &middot; Design &middot; AI
        </p>
      </div>
    </footer>
  );
}
