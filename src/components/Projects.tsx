"use client";

import { projects } from "@/lib/data";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-6">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            02 / Featured Work
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-accent/30 to-transparent" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-snow mb-4 leading-tight">
          Production systems,{" "}
          <span className="gradient-text">measurable impact.</span>
        </h2>
        <p className="text-muted-2 text-[15px] mb-16 max-w-xl">
          Every project is engineered for reliability, scalability, and
          business-grade data quality — not just a proof of concept.
        </p>

        {/* Featured cards */}
        <div className="space-y-6 mb-12">
          {featured.map((project, i) => (
            <FeaturedCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Other projects */}
        {others.length > 0 && (
          <div>
            <p className="font-mono text-xs text-muted tracking-widest uppercase mb-4">
              Other Projects
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {others.map((project) => (
                <MiniCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function FeaturedCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <div
      className="group relative border border-steel/20 bg-ink-2 hover:border-opacity-60 transition-all duration-500 overflow-hidden"
      style={
        {
          "--accent-color": project.accent,
          borderColor: `${project.accent}22`,
        } as React.CSSProperties
      }
    >
      {/* Accent line top */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(to right, ${project.accent}88, transparent)` }}
      />

      {/* Subtle glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 50% 60% at 10% 50%, ${project.accent}08, transparent)`,
        }}
      />

      <div className="relative z-10 p-8 md:p-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          {/* Left */}
          <div className="flex-1">
            {/* Index */}
            <span
              className="font-mono text-xs tracking-widest mb-3 block"
              style={{ color: project.accent + "88" }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3 className="font-display text-2xl md:text-3xl font-bold text-snow mb-2 group-hover:text-glow transition-all">
              {project.title}
            </h3>
            <p
              className="font-mono text-xs mb-5 tracking-wide"
              style={{ color: project.accent + "aa" }}
            >
              {project.subtitle}
            </p>

            <p className="text-muted-2 text-sm leading-relaxed max-w-2xl mb-6">
              {project.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-2.5 py-1 bg-ink-3 border border-steel/30 text-muted-2 hover:text-snow transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Metrics */}
          <div className="flex flex-row md:flex-col gap-3 md:min-w-[140px]">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="border border-steel/20 bg-ink-3/60 p-3 text-center hover:border-opacity-60 transition-all"
                style={{ borderColor: `${project.accent}22` }}
              >
                <div
                  className="font-display text-xl font-bold"
                  style={{ color: project.accent }}
                >
                  {m.value}
                </div>
                <div className="font-mono text-[10px] text-muted mt-0.5 tracking-wide leading-tight">
                  {m.label}
                </div>
              </div>
            ))}

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 border font-mono text-xs tracking-wider uppercase transition-all hover:bg-opacity-10"
                style={{
                  borderColor: `${project.accent}44`,
                  color: project.accent,
                }}
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <div
      className="group border border-steel/20 bg-ink-2 p-6 hover:border-opacity-60 transition-all duration-300"
      style={{ borderColor: `${project.accent}22` }}
    >
      <h3
        className="font-display font-semibold text-snow mb-1 text-lg group-hover:text-glow transition-all"
      >
        {project.title}
      </h3>
      <p className="font-mono text-xs mb-3" style={{ color: project.accent + "88" }}>
        {project.subtitle}
      </p>
      <p className="text-muted-2 text-sm leading-relaxed mb-4">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {project.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="font-mono text-[10px] px-2 py-0.5 bg-ink-3 border border-steel/20 text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
