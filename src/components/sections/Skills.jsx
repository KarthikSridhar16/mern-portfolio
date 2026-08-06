import React from 'react';
import { clientData } from '../../data/portfolioData';

/**
 * Skills
 * ------------------------------------------------------------------
 * Design intentionally unchanged from the previous version (user is
 * happy with it) — refactored to be data-driven + theme-aware.
 * The rotating icosahedron globe behind it is driven in App.jsx.
 * ------------------------------------------------------------------
 */

/* Per-category icon + accent styling (literal classes for Tailwind) */
const CATEGORY_STYLE = {
  Frontend: {
    hover: 'hover:border-cyan-500/30',
    icon: 'text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.3)] group-hover:rotate-12',
    gradient: 'from-cyan-500/5',
    svg: (
      <>
        <circle cx="12" cy="12" r="1" />
        <path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z" />
        <path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z" />
      </>
    ),
  },
  'Backend & APIs': {
    hover: 'hover:border-emerald-500/30',
    icon: 'text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)] group-hover:rotate-6',
    gradient: 'from-emerald-500/5',
    svg: (
      <>
        <rect x="3" y="4" width="18" height="7" rx="2" />
        <rect x="3" y="13" width="18" height="7" rx="2" />
        <path d="M7 9h.01" /><path d="M7 18h.01" />
      </>
    ),
  },
  Databases: {
    hover: 'hover:border-purple-400/30',
    icon: 'text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.3)] group-hover:-rotate-12',
    gradient: 'from-purple-500/5',
    svg: (
      <>
        <ellipse cx="12" cy="5" rx="7" ry="3" />
        <path d="M5 5v14c0 1.66 3.13 3 7 3s7-1.34 7-3V5" />
        <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
      </>
    ),
  },
  'Tools & Collaboration': {
    hover: 'hover:border-red-500/30',
    icon: 'text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.3)] group-hover:rotate-12',
    gradient: 'from-red-500/5',
    svg: (
      <>
        <line x1="6" x2="6" y1="3" y2="15" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 9a9 9 0 0 1-9 9" />
      </>
    ),
  },
};

const Skills = () => (
  <section className="overflow-hidden pt-32 pb-32 relative" id="skills">
    {/* Soft fade top/bottom so the 3D globe blends into the page */}
    <div
      className="absolute inset-0 z-10 pointer-events-none"
      style={{
        background:
          'linear-gradient(to bottom, color-mix(in srgb, var(--bg) 70%, transparent), transparent 30%, transparent 70%, color-mix(in srgb, var(--bg) 70%, transparent))',
      }}
    />

    <div className="flex flex-col min-h-[60vh] max-w-7xl z-20 mx-auto px-6 relative items-center justify-center">
      {/* Heading */}
      <div className="text-center mb-20 relative gs-reveal">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full surface border b-soft t-body text-sm font-medium mb-8 backdrop-blur-md transition-colors cursor-default shadow-lg shadow-black/10">
          <span>🤝</span> What I Bring to the Table
        </div>
        <h2 className="text-5xl md:text-6xl font-semibold t-heading tracking-tighter drop-shadow-2xl">
          How I Can Contribute &{' '}
          <span className="text-gradient">My Key Skills</span>
        </h2>
      </div>

      {/* Skill cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {clientData.skills.map((skill) => {
          const style = CATEGORY_STYLE[skill.category] ?? CATEGORY_STYLE.Frontend;
          return (
            <div
              key={skill.category}
              className={`gs-reveal group relative flex flex-col items-center justify-between p-8 min-h-[340px] rounded-[50px] border b-soft backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-xl ${style.hover}`}
              style={{ backgroundColor: 'var(--card-solid)' }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-b ${style.gradient} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Big icon */}
              <div
                className={`relative z-10 w-24 h-24 mb-6 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 filter ${style.icon}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"
                     strokeLinejoin="round" className="w-full h-full">
                  {style.svg}
                </svg>
              </div>

              {/* Title + summary */}
              <div className="relative z-10 text-center">
                <h3 className="t-heading font-semibold text-lg tracking-wide">
                  {skill.category}
                </h3>
                <p className="t-muted text-sm font-medium mt-1">{skill.summary}</p>
              </div>

              {/* Logos */}
              <div className="relative z-10 mt-6 flex flex-wrap justify-center gap-3">
                {skill.logos.map((logo) => (
                  <div
                    key={logo.alt}
                    className="w-9 h-9 rounded-full surface border b-soft flex items-center justify-center"
                    title={logo.alt}
                  >
                    <img src={logo.src} alt={logo.alt} className="w-5 h-5 object-contain" />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
