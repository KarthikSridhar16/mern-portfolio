import React from 'react';
import { clientData } from '../../data/portfolioData';

/**
 * Hero
 * ------------------------------------------------------------------
 * Same space theme as before, upgraded with:
 *  - Letter-staggered name reveal (spans animated by GSAP in App)
 *  - Typewriter cycling roles ("Full Stack Developer", ...)
 *  - Aurora gradient orbs + blueprint grid background layers
 *  - Magnetic CTA buttons (.magnetic — wired up in App)
 *
 * Every visible element is part of the paused reveal timeline in
 * App.jsx (#hero-badge, .hero-letter, #hero-role, #hero-sub,
 * #hero-cta, #hero-strip) so NOTHING shows during the warp loader.
 * ------------------------------------------------------------------
 */
const Hero = () => (
  <section
    id="hero"
    className="min-h-[100svh] md:min-h-screen flex flex-col justify-center items-center relative pt-20 overflow-hidden"
  >
    {/* --- Background decorations (behind text, above canvas) --- */}
    <div className="absolute inset-0 bg-grid pointer-events-none" />
    <div
      className="aurora w-[500px] h-[500px] -top-40 -left-40"
      style={{ background: 'var(--aurora1)' }}
    />
    <div
      className="aurora w-[400px] h-[400px] bottom-0 -right-32"
      style={{ background: 'var(--aurora2)', animationDelay: '-7s' }}
    />

    <div className="text-center max-w-5xl px-6 relative z-10 space-y-8">
      {/* Availability badge */}
      <div
        id="hero-badge"
        className="accent-chip inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium"
      >
        <span className="relative flex h-2 w-2">
          <span className="accent-dot animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" />
          <span className="accent-dot relative inline-flex rounded-full h-2 w-2" />
        </span>
        {clientData.availability}
      </div>

      {/* Name — split into letters for the staggered reveal */}
      <h1
        id="hero-heading"
        className="text-4xl sm:text-5xl md:text-8xl font-medium tracking-tighter t-heading leading-[1.05]"
      >
        <span aria-label={clientData.name}>
          {clientData.name.split('').map((char, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="hero-letter"
              style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
            >
              {char}
            </span>
          ))}
        </span>
        <br />
        {/* Typewriter role — hidden during load, revealed by timeline,
            then content driven by the typewriter loop in App.jsx */}
        <span
          id="hero-role"
          className="text-gradient text-glow inline-flex items-baseline min-h-[1.2em]"
        >
          <span id="typewriter">{clientData.title}</span>
          <span className="typewriter-caret self-stretch my-[0.12em]" aria-hidden="true" />
        </span>
      </h1>

      {/* Sub text */}
      <p
        id="hero-sub"
        className="text-lg t-body max-w-xl mx-auto font-light leading-relaxed"
      >
        {clientData.tagline}
      </p>

      {/* CTAs */}
      <div
        id="hero-cta"
        className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 opacity-0"
      >
        <a
          href="#projects"
          className="magnetic group relative px-8 py-3 font-medium rounded-full text-sm transition-all overflow-hidden"
          style={{
            backgroundColor: 'var(--btn-contrast-bg)',
            color: 'var(--btn-contrast-text)',
          }}
        >
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity" />
          <span>View Selected Works</span>
        </a>
        <a
          href="#contact"
          className="magnetic px-8 py-3 t-heading font-medium rounded-full border b-soft hover-accent-border text-sm transition-all"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          Contact Me
        </a>
      </div>
    </div>

    {/* Bottom strip — hidden during the loader (revealed by timeline) */}
    <div
      id="hero-strip"
      className="absolute bottom-10 left-0 right-0 w-full px-6 flex justify-between items-end t-faint text-xs tracking-wider uppercase z-10 opacity-0"
    >
      <div className="hidden md:block">{clientData.location}</div>
      <div className="flex flex-col items-center gap-2 animate-bounce opacity-50">
        <span>Scroll</span>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth="2" strokeLinecap="round"
             strokeLinejoin="round" className="w-4 h-4">
          <path d="M12 5v14" /><path d="m19 12-7 7-7-7" />
        </svg>
      </div>
      <div className="hidden md:block">{clientData.title}</div>
    </div>
  </section>
);

export default Hero;
