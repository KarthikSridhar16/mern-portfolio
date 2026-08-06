import React, { useState } from 'react';

/**
 * Navigation
 * ------------------------------------------------------------------
 * Fixed glass navbar. Receives the current theme + toggle handler
 * from App so the whole tree stays in sync. Includes the mobile
 * slide-down menu the previous version was missing.
 * ------------------------------------------------------------------
 */

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

/* Sun / moon icons for the theme switch */
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round"
       strokeLinejoin="round" className="w-4 h-4">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" /><path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" /><path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round"
       strokeLinejoin="round" className="w-4 h-4">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const Navigation = ({ theme, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 border-b b-soft backdrop-blur-xl"
         style={{ backgroundColor: 'var(--nav-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group cursor-pointer">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white transition-all"
            style={{ backgroundImage: 'var(--btn-grad)', boxShadow: '0 0 15px var(--glow)' }}
          >
            <span className="font-bold text-sm">K</span>
          </div>
          <span className="font-medium text-sm tracking-tight t-heading group-hover-accent">
            KARTHIK SRIDHAR
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8 text-xs font-medium tracking-wide t-muted uppercase">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}
               className="hover-accent">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="w-9 h-9 rounded-full border b-soft surface flex items-center justify-center t-muted hover-accent hover-accent-border transition-all cursor-pointer"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Get in touch (desktop) */}
          <a href="#contact"
             className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full border b-soft surface text-xs font-medium t-heading hover-accent-border transition-all"
             style={{ backgroundColor: 'var(--surface)' }}>
            <span>Get in touch</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                 strokeLinejoin="round" className="w-3 h-3">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </a>

          {/* Hamburger (mobile) */}
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 rounded-full border b-soft surface flex items-center justify-center t-heading cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                 strokeLinejoin="round" className="w-4 h-4">
              {menuOpen ? (
                <>
                  <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 border-t ${
          menuOpen ? 'max-h-80 b-soft' : 'max-h-0 border-transparent'
        }`}
        style={{ backgroundColor: 'var(--nav-bg)' }}
      >
        <div className="px-6 py-4 flex flex-col gap-4 text-sm font-medium tracking-wide t-muted uppercase">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}
               onClick={() => setMenuOpen(false)}
               className="hover-accent">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
