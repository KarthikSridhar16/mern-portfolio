import React from 'react';
import { clientData } from '../../data/portfolioData';

/**
 * Experience
 * ------------------------------------------------------------------
 * Timeline layout with the Blue Yonder role on top. Each entry keeps
 * the .experience-item class — App.jsx animates them individually on
 * scroll. Node/role hover colors are theme-aware via the .exp-*
 * classes in index.css (cyan in dark, teal in light).
 * ------------------------------------------------------------------
 */
const Experience = () => (
  <section id="experience" className="py-32 px-6 relative">
    <div className="max-w-3xl mx-auto">
      <div className="gs-reveal mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full surface border b-soft t-muted text-xs font-medium uppercase tracking-widest mb-4">
          <span className="accent-dot w-1.5 h-1.5 rounded-full" />
          Where I've Worked
        </div>
        <h2 className="text-3xl md:text-4xl font-medium t-heading tracking-tight flex items-center gap-4">
          <span className="accent-dot w-8 h-[1px]" /> Career Path
        </h2>
      </div>

      <div className="space-y-12 border-l b-soft ml-3 pl-8 relative">
        {clientData.experience.map((job) => (
          <div key={`${job.company}-${job.role}`} className="relative group experience-item">
            {/* Timeline node */}
            <span
              className={`exp-node absolute -left-[37px] top-1 h-4 w-4 rounded-full ${
                job.current ? 'exp-node-current' : ''
              }`}
            />

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2 gap-1">
              <h3 className="exp-role text-xl font-medium t-heading flex items-center gap-3 flex-wrap">
                {job.role}
                {job.current && (
                  <span className="accent-chip inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider">
                    <span className="accent-dot w-1.5 h-1.5 rounded-full animate-pulse" />
                    Current
                  </span>
                )}
              </h3>
              <span className="text-sm t-faint font-mono shrink-0">{job.period}</span>
            </div>

            <div className="text-sm font-medium t-muted mb-4">{job.company}</div>

            <p className="t-muted font-light leading-relaxed mb-4">
              {job.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {job.tech.map((tech) => (
                <span key={tech} className="badge-tech">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
