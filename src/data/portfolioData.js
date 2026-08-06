/**
 * portfolioData.js
 * ------------------------------------------------------------------
 * Single source of truth for all portfolio content.
 * Update text/links/projects here — no need to touch component JSX.
 * ------------------------------------------------------------------
 */

// PROJECT SCREENSHOTS
import VrumacarsImg from '../assets/projects/Vrumacars.png';
import MoviePointerImg from '../assets/projects/Moviepointer.png';
import ResetPasswordImg from '../assets/projects/resetpassword.png';
import SaseFoodImg from '../assets/projects/Sasefoods.png';

// RESUME + PROFILE PHOTO
import ResumePDF from '../assets/KarthikSridharResume.pdf';
import ProfileImg from '../assets/profile.jpg';

// SKILL LOGOS
import ReactLogo from '../assets/skills/react-logo.png';
import AngularLogo from '../assets/skills/angular.png';
import HtmlLogo from '../assets/skills/html.png';
import CssLogo from '../assets/skills/css.png';
import JsLogo from '../assets/skills/js.png';
import TsLogo from '../assets/skills/ts.png';
import NodeLogo from '../assets/skills/node.png';
import ExpressLogo from '../assets/skills/express.png';
import NextLogo from '../assets/skills/next.png';
import JavaLogo from '../assets/skills/java.png';
import MongoLogo from '../assets/skills/mongo.png';
import MysqlLogo from '../assets/skills/mysql.png';
import OracleLogo from '../assets/skills/oracle.png';
import GitLogo from '../assets/skills/git.png';
import GithubLogo from '../assets/skills/github.png';
import DockerLogo from '../assets/skills/docker.png';
import JiraLogo from '../assets/skills/jira.png';
import PostmanLogo from '../assets/skills/postman.png';

export const clientData = {
  name: 'Karthik Sridhar',
  title: 'Full Stack Developer',
  // Roles cycled by the hero typewriter effect
  roles: [
    'Full Stack Developer',
    'React Specialist',
    'Node.js Engineer',
    'UI / UX Enthusiast',
  ],
  tagline:
    'Full Stack Developer with 3+ years of experience building secure, high-performance applications for government & enterprise projects. Specialized in React, Node.js, Java services, SQL & NoSQL databases and modern web interactions.',
  availability: 'Available for Full Stack / Frontend Roles',
  email: 'sritherna@gmail.com',
  location: 'Based in India',
  github: 'https://github.com/KarthikSridhar16',
  linkedin: 'https://www.linkedin.com/in/karthiksridharn',
  resumePDF: ResumePDF,
  profileImage: ProfileImg,

  about: {
    heading: 'Engineering the full stack, end to end.',
    paragraphs: [
      "I'm a Full Stack Developer with 3+ years of hands-on experience delivering secure, scalable features for Department of Post projects — IPPB e-Passbook, RICT and ECMS — and enterprise product work at Blue Yonder. I bring concepts to life through meticulous design and clean code, focused on responsive, user-centric experiences.",
      'I work comfortably across the stack: React and Angular on the frontend, Node.js, Express and Java on the backend, with MongoDB, MySQL and Oracle databases underneath. My day-to-day spans OTP & session management, API management (APIM), automation workflows, dashboards and production issue-solving.',
    ],
    highlights: [
      'Secure auth flows — OTP, sessions, reCAPTCHA',
      'REST API design, integration & APIM',
      'Build & automation workflows',
      'Responsive, accessible, polished UI',
    ],
    stats: [
      { value: 3, suffix: '+', label: 'Years Experience' },
      { value: 10, suffix: '+', label: 'Projects Delivered' },
      { value: 15, suffix: '+', label: 'Technologies' },
    ],
  },

  projects: [
    {
      index: '01',
      name: 'Vrumacars',
      tagline: 'Vehicle Rental Platform',
      description:
        'Modern rental experience with hero slider, location-based search, filters, responsive layout and a booking-ready UI. Full-stack MERN build with clean routing and production-grade polish.',
      tech: ['React', 'Node.js', 'MongoDB', 'Routing'],
      badges: ['MERN App', 'Live • Production UI'],
      liveUrl: 'https://vrumacars.netlify.app/',
      githubUrl: 'https://github.com/KarthikSridhar16/vehiclerental_frontend.git',
      image: VrumacarsImg,
      accent: 'cyan',
      featured: true,
    },
    {
      index: '02',
      name: 'KS MoviePoint',
      tagline: 'Movie Explorer',
      description:
        'Carousel-based movie discovery powered by the TMDB API — latest, popular and top-rated movies with search, genre & rating filters wrapped in a glassmorphism UI.',
      tech: ['React', 'TMDB API', 'Glass UI'],
      badges: ['React App', 'TMDB API'],
      liveUrl: 'https://movie-revie.netlify.app/',
      githubUrl: 'https://github.com/KarthikSridhar16/movie-review',
      image: MoviePointerImg,
      accent: 'purple',
      featured: false,
    },
    {
      index: '03',
      name: 'SaseFood',
      tagline: 'Recipe Explorer',
      description:
        'Clean two-column layout with a rotating dish hero, recipe details, favorites page and a fully responsive UI built on TheMealDB API.',
      tech: ['React', 'REST API', 'Responsive'],
      badges: ['React App', 'TheMealDB API'],
      liveUrl: 'https://sasefood.netlify.app/',
      githubUrl: 'https://github.com/KarthikSridhar16/recipe-app.git',
      image: SaseFoodImg,
      accent: 'emerald',
      featured: false,
    },
    {
      index: '04',
      name: 'Secure Reset Password Flow',
      tagline: 'Auth & Token Validation',
      description:
        'Complete login / forgot-password flow with email verification, JWT-style token validation and secure password update screens backed by Node.js and MongoDB.',
      tech: ['React', 'Node.js', 'MongoDB'],
      badges: ['Auth Flow', 'Node + MongoDB'],
      liveUrl: 'https://reset-passwor.netlify.app/login',
      githubUrl: 'https://github.com/KarthikSridhar16/password-reset-frontend.git',
      image: ResetPasswordImg,
      accent: 'rose',
      featured: false,
    },
  ],

  skills: [
    {
      category: 'Frontend',
      summary: 'React · Angular · HTML · CSS · JavaScript · TypeScript',
      accent: 'cyan',
      logos: [
        { src: ReactLogo, alt: 'React' },
        { src: AngularLogo, alt: 'Angular' },
        { src: HtmlLogo, alt: 'HTML' },
        { src: CssLogo, alt: 'CSS' },
        { src: JsLogo, alt: 'JavaScript' },
        { src: TsLogo, alt: 'TypeScript' },
      ],
    },
    {
      category: 'Backend & APIs',
      summary: 'Node.js · Express.js · Next.js · Java',
      accent: 'emerald',
      logos: [
        { src: NodeLogo, alt: 'Node.js' },
        { src: ExpressLogo, alt: 'Express.js' },
        { src: NextLogo, alt: 'Next.js' },
        { src: JavaLogo, alt: 'Java' },
      ],
    },
    {
      category: 'Databases',
      summary: 'MongoDB · MySQL · Oracle DB',
      accent: 'purple',
      logos: [
        { src: MongoLogo, alt: 'MongoDB' },
        { src: MysqlLogo, alt: 'MySQL' },
        { src: OracleLogo, alt: 'Oracle DB' },
      ],
    },
    {
      category: 'Tools & Collaboration',
      summary: 'Git · GitHub · Docker · Jira · Postman',
      accent: 'red',
      logos: [
        { src: GitLogo, alt: 'Git' },
        { src: GithubLogo, alt: 'GitHub' },
        { src: DockerLogo, alt: 'Docker' },
        { src: JiraLogo, alt: 'Jira' },
        { src: PostmanLogo, alt: 'Postman' },
      ],
    },
  ],

  experience: [
    {
      role: 'Technical Consultant — INT',
      company: 'Blue Yonder',
      period: '2026 — Present', // TODO: confirm exact start date
      current: true,
      description:
        'Working on enterprise React applications — handling, building and enhancing product features. Driving build & automation workflows, API management (APIM) and delivering full-stack changes across frontend and backend services.',
      tech: ['React', 'APIM', 'Automation', 'Full Stack'],
    },
    {
      role: 'System Associate',
      company: 'Terafence Pvt. Ltd.',
      period: '2024 — 2026',
      current: false,
      description:
        'Delivered secure and scalable features for IPPB e-Passbook, RICT and ECMS. Implemented OTP & session management, reCAPTCHA flows, UI enhancements, GST-related updates and production issue fixes for Department of Post projects.',
      tech: ['React', 'Node.js', 'MongoDB', 'Security'],
    },
    {
      role: 'Technology Support Executive',
      company: 'Infosys',
      period: '2021 — 2023',
      current: false,
      description:
        'Worked on React-based UI development supporting existing features, handling UI changes, and performing manual testing and bug tracking using Jira. Identified and fixed UI issues, troubleshot functional problems and maintained stable, high-quality delivery of business processes.',
      tech: ['React', 'Jira', 'Testing'],
    },
  ],
};

export default clientData;
