import React from 'react';
import { clientData } from '../../data/portfolioData';

/**
 * Projects
 * ------------------------------------------------------------------
 * Redesigned as an asymmetric bento grid:
 *  - Featured project spans 4/6 columns, second spans 2/6,
 *    remaining two split 3/6 + 3/6.
 *  - Ghost index numbers (01–04), gradient image overlays,
 *    accent-tinted hover states per project.
 *  - Background layer: blueprint grid + glow orbs + floating dots.
 *  - Cards use .gs-reveal (batch scroll pop-in) + .spotlight-card
 *    (cursor glow) — both wired in App.jsx.
 * ------------------------------------------------------------------
 */

/* Per-accent Tailwind classes (kept literal so Tailwind can see them) */
const ACCENTS = {
  cyan: {
    title: 'group-hover:text-cyan-400',
    pill: 'hover:border-cyan-500/60',
    glow: 'from-cyan-500/20',
  },
  purple: {
    title: 'group-hover:text-purple-400',
    pill: 'hover:border-purple-500/60',
    glow: 'from-purple-500/20',
  },
  emerald: {
    title: 'group-hover:text-emerald-400',
    pill: 'hover:border-emerald-500/60',
    glow: 'from-emerald-500/20',
  },
  rose: {
    title: 'group-hover:text-rose-400',
    pill: 'hover:border-rose-500/60',
    glow: 'from-rose-500/20',
  },
};

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round"
       strokeLinejoin="round" className="w-3.5 h-3.5">
    <path d="M7 7h10v10" /><path d="M7 17 17 7" />
  </svg>
);

const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round"
       strokeLinejoin="round" className="w-3.5 h-3.5">
    <path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" />
  </svg>
);

const ProjectCard = ({ project, className = '', imageHeight = 'h-56' }) => {
  const accent = ACCENTS[project.accent] ?? ACCENTS.cyan;

  return (
    <article
      className={`gs-reveal glass-card spotlight-card rounded-3xl group relative overflow-hidden flex flex-col ${className}`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${imageHeight} shrink-0`}>
        <img
          src={project.image}
          alt={`${project.name} — ${project.tagline}`}
          loading="lazy"
          className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
        />
        {/* Fade image into the card body */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, var(--img-overlay), transparent 55%)',
          }}
        />
        {/* Category badges */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
          {project.badges.map((badge) => (
            <span
              key={badge}
              className="px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-[11px] text-white font-medium"
            >
              {badge}
            </span>
          ))}
        </div>
        {/* Ghost index number */}
        <span className="absolute -bottom-4 right-4 text-[90px] leading-none font-semibold t-heading opacity-[0.07] select-none pointer-events-none tracking-tighter">
          {project.index}
        </span>
      </div>

      {/* Body */}
      <div className="p-6 md:p-7 flex flex-col grow relative z-10">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <h3 className={`text-xl font-medium t-heading transition-colors ${accent.title}`}>
              {project.name}
            </h3>
            <p className="text-xs t-faint mt-1 uppercase tracking-wider">
              {project.tagline}
            </p>
          </div>
          <span className="text-xs font-mono t-faint shrink-0 mt-1">
            {project.index}
          </span>
        </div>

        <p className="t-muted text-sm leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Footer: tech chips + links */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span key={tech} className="badge-tech">{tech}</span>
            ))}
          </div>
          <div className="flex gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border b-soft text-xs t-heading transition-all ${accent.pill}`}
              style={{ backgroundColor: 'var(--surface)' }}
            >
              Live <ArrowIcon />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border b-soft text-xs t-muted transition-all ${accent.pill}`}
            >
              Code <CodeIcon />
            </a>
          </div>
        </div>
      </div>

      {/* Accent glow on hover (bottom edge) */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t ${accent.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}
      />
    </article>
  );
};

const Projects = () => {
  const [featured, second, third, fourth] = clientData.projects;

  return (
    <section id="projects" className="py-32 px-6 relative overflow-hidden">
      {/* --- Background elements --- */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div
        className="aurora w-[450px] h-[450px] top-20 -left-52"
        style={{ background: 'var(--aurora1)' }}
      />
      <div
        className="aurora w-[500px] h-[500px] bottom-10 -right-56"
        style={{ background: 'var(--aurora2)', animationDelay: '-5s' }}
      />
      {/* Floating dots */}
      <div className="float-dot w-2 h-2 top-[15%] left-[8%] opacity-40" />
      <div className="float-dot w-1.5 h-1.5 top-[35%] right-[12%] opacity-30" style={{ animationDelay: '-2s' }} />
      <div className="float-dot w-2.5 h-2.5 bottom-[20%] left-[15%] opacity-25" style={{ animationDelay: '-4s' }} />
      <div className="float-dot w-1.5 h-1.5 bottom-[40%] right-[6%] opacity-40" style={{ animationDelay: '-1s' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="gs-reveal">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full surface border b-soft t-muted text-xs font-medium uppercase tracking-widest mb-4">
              <span className="accent-dot w-1.5 h-1.5 rounded-full" />
              Selected Works
            </div>
            <h2 className="text-4xl md:text-5xl font-medium t-heading tracking-tight mb-2">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="t-muted font-light max-w-md">
              A curated selection of my technical work — from full-stack
              platforms to polished API-driven experiences.
            </p>
          </div>
          <a
            href={clientData.github}
            target="_blank"
            rel="noreferrer"
            className="gs-reveal flex items-center gap-2 t-accent text-sm hover:opacity-80 transition-opacity"
          >
            View GitHub <ArrowIcon />
          </a>
        </div>

        {/* Bento grid: 4+2 on top row, 3+3 below (lg screens) */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
          <ProjectCard project={featured} className="lg:col-span-4" imageHeight="h-56 md:h-72" />
          <ProjectCard project={second} className="lg:col-span-2" imageHeight="h-56 md:h-72" />
          <ProjectCard project={third} className="lg:col-span-3" imageHeight="h-56" />
          <ProjectCard project={fourth} className="lg:col-span-3" imageHeight="h-56" />
        </div>
      </div>
    </section>
  );
};

export default Projects;
