import React from 'react';
import { clientData } from '../../data/portfolioData';

/**
 * Contact + Footer
 * ------------------------------------------------------------------
 * Lightly polished: availability chip, dual CTAs (email + LinkedIn),
 * labeled social circles, ambient glow. Dead Twitter link removed.
 * ------------------------------------------------------------------
 */

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round"
       strokeLinejoin="round" className="w-5 h-5">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round"
       strokeLinejoin="round" className="w-5 h-5">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round"
       strokeLinejoin="round" className="w-5 h-5">
    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    <rect x="2" y="4" width="20" height="16" rx="2" />
  </svg>
);

const Contact = () => (
  <>
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-2xl mx-auto text-center relative z-10">
        {/* Availability chip */}
        <div className="gs-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full surface border b-soft t-muted text-xs font-medium uppercase tracking-widest mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          Open for new opportunities
        </div>

        <h2 className="gs-reveal text-5xl md:text-6xl font-medium t-heading tracking-tighter mb-8">
          Let's build <br />
          <span className="text-gradient">something great.</span>
        </h2>

        <p className="gs-reveal text-lg t-muted mb-12 font-light max-w-lg mx-auto">
          Have a project in mind? I'm always interested in hearing about new
          ideas, dashboards and web experiences I can help bring to life.
        </p>

        {/* Primary CTAs */}
        <div className="gs-reveal flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={`mailto:${clientData.email}`}
            className="magnetic inline-flex items-center gap-3 px-8 py-4 font-medium rounded-full hover:scale-105 transition-transform"
            style={{
              backgroundColor: 'var(--btn-contrast-bg)',
              color: 'var(--btn-contrast-text)',
            }}
          >
            <MailIcon />
            {clientData.email}
          </a>
          <a
            href={clientData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="magnetic inline-flex items-center gap-3 px-8 py-4 rounded-full border b-soft t-heading hover-accent-border transition-all"
            style={{ backgroundColor: 'var(--surface)' }}
          >
            <LinkedinIcon />
            Connect on LinkedIn
          </a>
        </div>

        {/* Social circles */}
        <div className="gs-reveal mt-16 flex justify-center gap-6">
          {[
            { href: clientData.github, label: 'GitHub', icon: <GithubIcon /> },
            { href: clientData.linkedin, label: 'LinkedIn', icon: <LinkedinIcon /> },
            { href: `mailto:${clientData.email}`, label: 'Email', icon: <MailIcon /> },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={social.label}
              className="w-12 h-12 rounded-full border b-soft surface flex items-center justify-center t-muted hover-accent hover-accent-border hover:-translate-y-1 transition-all"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Ambient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[300px] blur-[100px] rounded-full pointer-events-none"
        style={{ background: 'var(--aurora1)' }}
      />
    </section>

    <footer className="py-8 border-t b-soft text-center">
      <p className="t-faint text-xs">
        © {new Date().getFullYear()} {clientData.name} — {clientData.title}.
        Crafted with React, Three.js & Tailwind.
      </p>
    </footer>
  </>
);

export default Contact;
