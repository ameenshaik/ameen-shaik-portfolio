"use client";

import { profile, education, certifications } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-32 relative">
      {/* Dot grid bg */}
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            01 / About
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-accent/30 to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: bio */}
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-snow mb-8 leading-tight">
              Engineering data systems{" "}
              <span className="gradient-text">at global scale.</span>
            </h2>

            <div className="space-y-4">
              {profile.about.map((para, i) => (
                <p key={i} className="text-muted-2 leading-relaxed text-[15px]">
                  {para}
                </p>
              ))}
            </div>

            {/* Certs */}
            <div className="mt-8">
              <p className="font-mono text-xs text-muted tracking-widest uppercase mb-3">
                Certifications
              </p>
              <div className="flex flex-wrap gap-2">
                {certifications.map((c) => (
                  <span
                    key={c}
                    className="px-3 py-1.5 bg-ink-3 border border-steel/30 font-mono text-xs text-muted-2 hover:border-accent/30 hover:text-accent transition-colors"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: education + stack snapshot */}
          <div className="space-y-6">
            {/* Education */}
            <div className="border border-steel/20 bg-ink-2 p-6 hover:border-accent/20 transition-colors">
              <p className="font-mono text-xs text-accent tracking-widest uppercase mb-5">
                Education
              </p>
              <div className="space-y-5">
                {education.map((ed, i) => (
                  <div key={i} className={i > 0 ? "pt-5 border-t border-steel/20" : ""}>
                    <div className="flex items-start justify-between gap-4 mb-1">
                      <h3 className="font-display font-semibold text-snow text-sm leading-snug">
                        {ed.degree}
                      </h3>
                      <span className="font-mono text-xs text-muted whitespace-nowrap shrink-0">
                        {ed.period.split(" ")[ed.period.split(" ").length - 1]}
                      </span>
                    </div>
                    <p className="font-body text-muted-2 text-sm">{ed.school}</p>
                    {ed.focus && (
                      <p className="font-mono text-xs text-accent/70 mt-1">
                        Focus: {ed.focus}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Pipeline visual */}
            <div className="border border-steel/20 bg-ink-2 p-6 hover:border-accent/20 transition-colors">
              <p className="font-mono text-xs text-accent tracking-widest uppercase mb-5">
                Data Pipeline Flow
              </p>
              <div className="flex items-center gap-0 overflow-x-auto">
                {["Source", "Ingest", "Transform", "Model", "Serve"].map((step, i) => (
                  <div key={step} className="flex items-center shrink-0">
                    <div className="group flex flex-col items-center">
                      <div className="w-10 h-10 flex items-center justify-center border border-steel/40 bg-ink-3 group-hover:border-accent/60 group-hover:bg-accent/5 transition-all">
                        <span className="font-mono text-xs text-muted-2 group-hover:text-accent transition-colors">
                          {i + 1}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-muted mt-1.5 tracking-wide">
                        {step}
                      </span>
                    </div>
                    {i < 4 && (
                      <div className="w-6 h-px bg-gradient-to-r from-steel/60 to-steel/20 mx-0.5 relative top-[-7px]">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-l-4 border-l-steel/60 border-y-2 border-y-transparent" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-4 flex gap-2 flex-wrap">
                {["Bronze", "Silver", "Gold"].map((layer, i) => (
                  <span
                    key={layer}
                    className="font-mono text-xs px-2 py-1"
                    style={{
                      color: ["#cd7f32", "#aaa", "#ffd700"][i],
                      border: `1px solid ${["#cd7f3244", "#aaaa", "#ffd70044"][i]}`,
                      backgroundColor: `${["#cd7f3211", "#aaa1", "#ffd70011"][i]}`,
                    }}
                  >
                    {layer} Layer
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
