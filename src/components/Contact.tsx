"use client";

import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,229,204,0.05), transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 max-w-xs mx-auto">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/30" />
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            05 / Contact
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-accent/30 to-transparent" />
        </div>

        <h2 className="font-display text-5xl md:text-6xl font-bold text-snow mb-6 leading-tight">
          Let&apos;s build{" "}
          <span className="gradient-text">something real.</span>
        </h2>

        <p className="text-muted-2 text-lg leading-relaxed mb-12 max-w-xl mx-auto">
          Open to full-time Data Engineering and ML Infrastructure roles.
          If you&apos;re building something that demands serious data
          architecture, let&apos;s talk.
        </p>

        {/* Primary CTA */}
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex items-center gap-3 px-8 py-4 bg-accent text-ink font-display font-bold text-base tracking-wide hover:bg-accent/90 transition-all duration-300 mb-12 glow-accent-strong"
        >
          <MailIcon />
          {profile.email}
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </a>

        {/* Links row */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 border border-steel/40 text-muted-2 font-mono text-xs tracking-wider uppercase hover:text-accent hover:border-accent/40 transition-all"
          >
            <LinkedInIcon />
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 border border-steel/40 text-muted-2 font-mono text-xs tracking-wider uppercase hover:text-accent hover:border-accent/40 transition-all"
          >
            <GitHubIcon />
            GitHub
          </a>
          <span className="flex items-center gap-2 px-5 py-2.5 border border-steel/20 text-muted font-mono text-xs">
            <PhoneIcon />
            {profile.phone}
          </span>
        </div>

        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 border border-accent/30 bg-accent/5 font-mono text-xs text-accent tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          {profile.availability}
        </div>
      </div>
    </section>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.69a16 16 0 0 0 6 6l.91-1.14a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
