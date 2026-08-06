import React from 'react';
import { clientData } from '../../data/portfolioData';

/**
 * About
 * ------------------------------------------------------------------
 * Keeps the torus-knot background animation (driven in App.jsx).
 *  - Desktop: photo left, content right.
 *  - Mobile: photo comes FIRST; as the content scrolls up, the photo
 *    slowly fades/scales away behind it (scrubbed ScrollTrigger on
 *    #about-photo / #about-text, registered via gsap.matchMedia in
 *    App.jsx — mobile only).
 *  - Animated stat counters (.counter, data-target — run in App.jsx).
 * ------------------------------------------------------------------
 */

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
       strokeLinejoin="round" className="w-3.5 h-3.5">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const About = () => {
  const { about } = clientData;

  return (
    <section id="about" className="overflow-hidden pt-32 pr-6 pb-32 pl-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        {/* ---------- Photo card (first in flow: top on mobile, left on lg) ----------
            NOTE: no .gs-reveal here — the mobile scroll-fade scrub owns
            this element's opacity and the two would fight. */}
        <div id="about-photo" className="relative">
          <div className="relative w-full max-w-md mx-auto">
            {/* Ambient glow behind the photo */}
            <div
              className="absolute -inset-6 rounded-[2.5rem] blur-3xl animate-pulse"
              style={{
                background:
                  'linear-gradient(to top right, var(--aurora1), var(--aurora2))',
              }}
            />

            {/* Gradient ring frame */}
            <div className="ring-grad relative rounded-[2rem] p-[2px] shadow-2xl">
              <div className="rounded-[calc(2rem-2px)] overflow-hidden aspect-[4/5]"
                   style={{ backgroundColor: 'var(--bg-soft)' }}>
                <img
                  src={clientData.profileImage}
                  alt={`${clientData.name} — ${clientData.title}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Floating "open to work" chip (top-right) */}
            <div className="absolute -top-4 -right-2 md:-right-6 glass-card rounded-full px-4 py-2 flex items-center gap-2 text-xs font-medium t-heading z-20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Open to opportunities
            </div>

            {/* Floating mini code card (bottom-left) */}
            <div className="absolute -bottom-8 -left-2 md:-left-8 glass-card p-4 rounded-xl z-20 rotate-[-3deg] hover:rotate-0 transition-transform duration-500 shadow-2xl">
              <div className="flex gap-1.5 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
              <div className="font-mono text-[11px] leading-relaxed">
                <div>
                  <span className="text-pink-400">const</span>
                  <span className="text-blue-400"> developer</span>
                  <span className="t-muted"> = {'{'}</span>
                </div>
                <div className="pl-4">
                  <span className="t-faint">stack:</span>
                  <span className="text-emerald-400"> 'Full Stack'</span>
                  <span className="t-muted">,</span>
                </div>
                <div className="pl-4">
                  <span className="t-faint">passion:</span>
                  <span className="text-emerald-400"> 'Clean UI'</span>
                </div>
                <div><span className="t-muted">{'};'}</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Text content (scrolls up over the fading photo on mobile) ---------- */}
        <div id="about-text" className="relative z-10">
          <div className="gs-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full surface border b-soft t-muted text-xs font-medium uppercase tracking-widest mb-6">
            <span className="accent-dot w-1.5 h-1.5 rounded-full" />
            About Me
          </div>

          <h2 className="gs-reveal text-4xl md:text-5xl font-medium t-heading tracking-tight mb-8 leading-tight">
            {about.heading}
          </h2>

          <div className="gs-reveal space-y-5 text-base md:text-lg t-muted font-light leading-relaxed">
            {about.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Highlight checklist */}
          <ul className="gs-reveal mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {about.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm t-body">
                <span className="accent-check mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0">
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>

          {/* Download CV */}
          <div className="gs-reveal mt-10 flex flex-wrap gap-4">
            <a
              href={clientData.resumePDF}
              download
              className="magnetic btn-grad inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white hover:scale-[1.02] duration-300"
            >
              <span>Download CV</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none"
                   viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path d="M12 3v14" /><path d="m7 12 5 5 5-5" /><path d="M5 19h14" />
              </svg>
            </a>
          </div>

          {/* Animated stats */}
          <div className="gs-reveal mt-10 grid grid-cols-3 gap-6 border-t b-soft pt-8">
            {about.stats.map((stat) => (
              <div key={stat.label}>
                <span
                  className="counter block text-3xl md:text-4xl font-semibold t-heading mb-1"
                  data-target={stat.value}
                  data-suffix={stat.suffix}
                >
                  0{stat.suffix}
                </span>
                <span className="text-xs t-faint uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
