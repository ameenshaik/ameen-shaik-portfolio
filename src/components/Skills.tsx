"use client";

import { skills } from "@/lib/data";

const coreTools = [
  { name: "Azure Data Factory", pct: 95 },
  { name: "Databricks / PySpark", pct: 92 },
  { name: "Power BI", pct: 93 },
  { name: "SQL Server / T-SQL", pct: 97 },
  { name: "Python", pct: 90 },
  { name: "SSIS / SSAS", pct: 88 },
  { name: "Delta Lake", pct: 85 },
  { name: "dbt", pct: 80 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative">
      <div
        className="absolute inset-0 dot-grid opacity-20 pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-6">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            04 / Skills
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-accent/30 to-transparent" />
        </div>

        <h2 className="font-display text-4xl md:text-5xl font-bold text-snow mb-4 leading-tight">
          Full-stack{" "}
          <span className="gradient-text">data expertise.</span>
        </h2>
        <p className="text-muted-2 text-[15px] mb-16 max-w-xl">
          From raw ingestion through to executive dashboards — commanding
          the entire modern data engineering stack.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Proficiency bars */}
          <div>
            <p className="font-mono text-xs text-muted tracking-widest uppercase mb-6">
              Core Proficiencies
            </p>
            <div className="space-y-4">
              {coreTools.map((tool) => (
                <div key={tool.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-xs text-ghost tracking-wide">
                      {tool.name}
                    </span>
                    <span className="font-mono text-xs text-muted">{tool.pct}%</span>
                  </div>
                  <div className="h-1 bg-ink-4 relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 transition-all duration-1000"
                      style={{
                        width: `${tool.pct}%`,
                        background:
                          "linear-gradient(to right, #00e5cc, #3d7fff)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skill categories */}
          <div>
            <p className="font-mono text-xs text-muted tracking-widest uppercase mb-6">
              Technology Stack
            </p>
            <div className="grid grid-cols-1 gap-3">
              {Object.values(skills).map((category) => (
                <SkillCategory key={category.label} category={category} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillCategory({
  category,
}: {
  category: { label: string; icon: string; items: string[] };
}) {
  return (
    <div className="group border border-steel/20 bg-ink-2 p-4 hover:border-accent/20 transition-all duration-300">
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-accent text-sm">{category.icon}</span>
        <span className="font-mono text-xs text-muted-2 tracking-widest uppercase">
          {category.label}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {category.items.map((item) => (
          <span
            key={item}
            className="font-mono text-xs px-2.5 py-1 bg-ink-3 border border-steel/20 text-muted-2 hover:text-snow hover:border-accent/30 transition-all cursor-default"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
