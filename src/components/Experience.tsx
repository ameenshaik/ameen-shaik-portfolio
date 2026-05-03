"use client";

import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-32 relative">
      {/* Subtle bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 40% at 50% 50%, rgba(0,229,204,0.03), transparent)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-6">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            03 / Experience
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-accent/30 to-transparent" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-snow mb-4 leading-tight">
          4.5 years of{" "}
          <span className="gradient-text">shipping at scale.</span>
        </h2>
        <p className="text-muted-2 text-[15px] mb-16 max-w-xl">
          From global automotive finance platforms to university automation
          — building reliable data infrastructure across domains.
        </p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-3.5 top-4 bottom-4 w-px"
            style={{
              background:
                "linear-gradient(to bottom, #00e5cc44, #3d7fff44, transparent)",
            }}
          />

          <div className="space-y-0">
            {experience.map((job, i) => (
              <ExperienceCard key={job.id} job={job} isLast={i === experience.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({
  job,
  isLast,
}: {
  job: (typeof experience)[0];
  isLast: boolean;
}) {
  return (
    <div className={`relative pl-12 ${isLast ? "pb-0" : "pb-10"}`}>
      {/* Dot */}
      <div
        className="absolute left-0 top-1.5 w-7 h-7 border-2 flex items-center justify-center bg-ink-2 z-10"
        style={{ borderColor: `${job.accent}60` }}
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: job.accent }}
        />
      </div>

      {/* Card */}
      <div
        className="group border border-steel/20 bg-ink-2 p-7 hover:border-opacity-60 transition-all duration-300"
        style={{ borderColor: `${job.accent}18` }}
      >
        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-5">
          <div>
            <h3 className="font-display font-bold text-snow text-xl mb-1 leading-snug">
              {job.role}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-sm font-bold" style={{ color: job.accent }}>
                {job.company}
              </span>
              {job.client && (
                <>
                  <span className="text-muted/60">·</span>
                  <span className="font-mono text-xs text-muted-2">
                    Client: {job.client}
                  </span>
                </>
              )}
            </div>
          </div>
          <div className="flex flex-col md:items-end gap-1 shrink-0">
            <span className="font-mono text-xs text-muted-2 bg-ink-3 px-3 py-1 border border-steel/20">
              {job.period}
            </span>
            <span className="font-mono text-xs text-muted">{job.location}</span>
          </div>
        </div>

        {/* Bullets */}
        <ul className="space-y-2.5 mb-5">
          {job.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className="mt-1.5 w-1 h-1 rounded-full shrink-0"
                style={{ backgroundColor: job.accent + "aa" }}
              />
              <span className="text-muted-2 text-sm leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>

        {/* Stack */}
        <div className="flex flex-wrap gap-2">
          {job.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] px-2 py-0.5 bg-ink-3 border border-steel/20 text-muted hover:text-snow transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
