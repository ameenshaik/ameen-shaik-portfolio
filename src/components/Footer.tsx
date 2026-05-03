import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-steel/20 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name} · Boston, MA
        </span>
        <div className="flex items-center gap-6">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted hover:text-accent transition-colors tracking-wider uppercase"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted hover:text-accent transition-colors tracking-wider uppercase"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="font-mono text-xs text-muted hover:text-accent transition-colors tracking-wider uppercase"
          >
            Email
          </a>
        </div>
        <span className="font-mono text-xs text-steel">
          Data Engineer · MS CS @ Northeastern
        </span>
      </div>
    </footer>
  );
}
