"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/lib/data";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const nodes: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const count = Math.min(60, Math.floor(window.innerWidth / 20));

    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,229,204,${0.08 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,229,204,0.3)";
        ctx.fill();

        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated network canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.6 }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,229,204,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #0a0a0f)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        {/* Status badge */}
        <div
          className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 border border-accent/30 bg-accent/5 font-mono text-xs text-accent tracking-wider uppercase"
          style={{ animation: "fadeIn 0.5s ease forwards" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Available · MS CS @ Northeastern · Boston, MA
        </div>

        {/* Name */}
        <h1
          className="font-display font-bold leading-none mb-4"
          style={{
            fontSize: "clamp(3rem, 8vw, 7rem)",
            animation: "fadeUp 0.6s ease 0.1s both",
          }}
        >
          <span className="block text-snow">
            {profile.name.split(" ")[0]}
          </span>
          <span className="block gradient-text">{profile.name.split(" ")[1]}</span>
        </h1>

        {/* Tagline */}
        <div
          className="mb-8"
          style={{ animation: "fadeUp 0.6s ease 0.25s both" }}
        >
          {profile.tagline.split("\n").map((line, i) => (
            <p
              key={i}
              className="font-display text-xl md:text-2xl font-medium text-ghost/80 leading-snug"
            >
              {line}
            </p>
          ))}
        </div>

        {/* Role pill */}
        <div
          className="flex flex-wrap items-center gap-3 mb-12"
          style={{ animation: "fadeUp 0.6s ease 0.35s both" }}
        >
          <span className="font-mono text-sm text-muted-2">
            {profile.subheadline}
          </span>
        </div>

        {/* CTAs */}
        <div
          className="flex flex-wrap gap-4 mb-20"
          style={{ animation: "fadeUp 0.6s ease 0.45s both" }}
        >
          <a
            href="#projects"
            className="group flex items-center gap-2 px-6 py-3 bg-accent text-ink font-display font-semibold text-sm tracking-wide hover:bg-accent/90 transition-all duration-300"
          >
            View My Work
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 px-6 py-3 border border-steel/60 text-ghost font-display font-medium text-sm tracking-wide hover:border-accent/60 hover:text-accent transition-all duration-300"
          >
            Get In Touch
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-steel/40 text-muted-2 font-mono text-xs tracking-wider uppercase hover:text-snow hover:border-steel/80 transition-all duration-300"
          >
            <GitHubIcon />
            GitHub
          </a>
        </div>

        {/* Stats row */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-px border border-steel/20 bg-steel/20"
          style={{ animation: "fadeUp 0.6s ease 0.55s both" }}
        >
          {profile.stats.map((stat, i) => (
            <div
              key={i}
              className="bg-ink-2 px-6 py-5 hover:bg-ink-3 transition-colors group"
            >
              <div className="font-display text-3xl font-bold gradient-text group-hover:text-glow transition-all">
                {stat.value}
              </div>
              <div className="font-mono text-xs text-muted-2 mt-1 tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ animation: "fadeIn 1s ease 1.2s both" }}
      >
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-accent/60 to-transparent" />
      </div>
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}
