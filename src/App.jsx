import React, { useEffect } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// PROJECTS
import VrumacarsImg from './assets/projects/Vrumacars.png';
import MoviePointerImg from './assets/projects/Moviepointer.png';
import ResetPasswordImg from './assets/projects/resetpassword.png';
import SaseFoodImg from './assets/projects/Sasefoods.png';
import ResumePDF from './assets/KarthikSridharResume.pdf';

// FRONTEND
import ReactLogo from './assets/skills/react-logo.png';
import AngularLogo from './assets/skills/angular.png';
import HtmlLogo from './assets/skills/html.png';
import CssLogo from './assets/skills/css.png';
import JsLogo from './assets/skills/js.png';
import TsLogo from './assets/skills/ts.png';

// BACKEND
import NodeLogo from './assets/skills/node.png';
import ExpressLogo from './assets/skills/express.png';
import NextLogo from './assets/skills/next.png';
import JavaLogo from './assets/skills/java.png';

// DATABASES
import MongoLogo from './assets/skills/mongo.png';
import MysqlLogo from './assets/skills/mysql.png';
import OracleLogo from './assets/skills/oracle.png';

// TOOLS
import GitLogo from './assets/skills/git.png';
import GithubLogo from './assets/skills/github.png';
import DockerLogo from './assets/skills/docker.png';
import JiraLogo from './assets/skills/jira.png';
import PostmanLogo from './assets/skills/postman.png';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  useEffect(() => {
    // -------------------------
    // Spotlight hover on cards
    // -------------------------
    const cards = document.querySelectorAll('.spotlight-card');
    cards.forEach((card) => {
      const handleMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
      };
      card.addEventListener('mousemove', handleMove);
    });

    // -------------------------
    // THREE.js Setup
    // -------------------------
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020617, 0.02);

    // Start with a wide FOV for the warp effect
    const camera = new THREE.PerspectiveCamera(
      120,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const canvas = document.querySelector('#world');
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // -------------------------
    // HERO STARFIELD
    // -------------------------
    const heroGroup = new THREE.Group();
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 3000;
    const posArray = new Float32Array(starsCount * 3);
    const velocityArray = new Float32Array(starsCount);

    for (let i = 0; i < starsCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 50;
      posArray[i + 1] = (Math.random() - 0.5) * 50;
      posArray[i + 2] = (Math.random() - 0.5) * 50;
      velocityArray[i / 3] = Math.random() * 0.05 + 0.02;
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const starsMaterial = new THREE.PointsMaterial({
      size: 0.05,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });

    const starField = new THREE.Points(starsGeometry, starsMaterial);
    heroGroup.add(starField);
    scene.add(heroGroup);

    // -------------------------
    // ABOUT GROUP
    // -------------------------
    const aboutGroup = new THREE.Group();
    const geometry = new THREE.TorusKnotGeometry(2, 0.6, 150, 20);
    const material = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0,
    });
    const torusKnot = new THREE.Mesh(geometry, material);
    aboutGroup.add(torusKnot);

    const aboutParticlesGeo = new THREE.BufferGeometry();
    const aboutPCount = 200;
    const aboutPPos = new Float32Array(aboutPCount * 3);
    for (let i = 0; i < aboutPCount * 3; i++) {
      aboutPPos[i] = (Math.random() - 0.5) * 8;
    }
    aboutParticlesGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(aboutPPos, 3)
    );
    const aboutParticlesMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.02,
      transparent: true,
      opacity: 0,
    });
    const aboutParticles = new THREE.Points(
      aboutParticlesGeo,
      aboutParticlesMaterial
    );
    aboutGroup.add(aboutParticles);

    aboutGroup.position.set(2, 0, -5);
    aboutGroup.visible = false;
    scene.add(aboutGroup);

    // -------------------------
    // SKILLS GLOBE
    // -------------------------
    const skillsGroup = new THREE.Group();
    const radius = 3.5;
    const detail = 2;
    const icosaGeometry = new THREE.IcosahedronGeometry(radius, detail);

    const wireframeGeo = new THREE.WireframeGeometry(icosaGeometry);
    const wireframeMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0,
    });
    const wireframeMesh = new THREE.LineSegments(wireframeGeo, wireframeMat);
    skillsGroup.add(wireframeMesh);

    const positions = icosaGeometry.attributes.position.array;
    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );
    const pointsMaterial = new THREE.PointsMaterial({
      color: 0x22d3ee,
      size: 0.09,
      transparent: true,
      opacity: 0,
      map: getDotTexture(),
      alphaTest: 0.5,
    });
    const pointsMesh = new THREE.Points(pointsGeometry, pointsMaterial);
    skillsGroup.add(pointsMesh);

    skillsGroup.position.set(0, -2, -10);
    skillsGroup.visible = false;
    scene.add(skillsGroup);

    function getDotTexture() {
      const canvasDot = document.createElement('canvas');
      canvasDot.width = 32;
      canvasDot.height = 32;
      const context = canvasDot.getContext('2d');
      const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      context.fillStyle = gradient;
      context.fillRect(0, 0, 32, 32);
      const texture = new THREE.Texture(canvasDot);
      texture.needsUpdate = true;
      return texture;
    }

    // -------------------------
    // ANIMATION LOOP / LOADER STATE
    // -------------------------
    const clock = new THREE.Clock();
    let mouseX = 0;
    let mouseY = 0;
    let animationId = null;

    let isLoading = true;
    const speedFactor = { value: 10 }; // high speed during warp

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    function animate() {
      animationId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      if (heroGroup.visible) {
        const positionsArr = starsGeometry.attributes.position.array;
        const mul = speedFactor.value;

        for (let i = 0; i < starsCount; i++) {
          positionsArr[i * 3 + 2] += velocityArray[i] * mul;

          if (positionsArr[i * 3 + 2] > 10) {
            positionsArr[i * 3 + 2] = -40;
          }
        }

        starsGeometry.attributes.position.needsUpdate = true;

        if (isLoading) {
          // Camera shake during warp
          camera.position.x = (Math.random() - 0.5) * 0.4;
          camera.position.y = (Math.random() - 0.5) * 0.4;
        } else {
          // Smooth parallax after load
          heroGroup.rotation.z = time * 0.05;
          heroGroup.rotation.x += (mouseY * 0.1 - heroGroup.rotation.x) * 0.05;
          heroGroup.rotation.y += (mouseX * 0.1 - heroGroup.rotation.y) * 0.05;
        }
      }

      if (aboutGroup.visible) {
        torusKnot.rotation.x = time * 0.2;
        torusKnot.rotation.y = time * 0.3;
        aboutGroup.rotation.y += 0.002;
      }

      if (skillsGroup.visible) {
        skillsGroup.rotation.y = time * 0.13;
        skillsGroup.rotation.x = Math.sin(time * 0.2) * 0.12;
      }

      renderer.render(scene, camera);
    }
    animate();

    // -------------------------
    // HERO ScrollTrigger (stars fade on scroll)
    // -------------------------
    ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      end: 'bottom center',
      scrub: true,
      onUpdate: (self) => {
        heroGroup.visible = true;
        const opacity = 1 - self.progress * 1.5;
        starsMaterial.opacity = Math.max(0, opacity);
        heroGroup.scale.setScalar(1 + self.progress * 0.5);
        if (opacity <= 0) heroGroup.visible = false;
      },
    });

    // -------------------------
    // ABOUT ScrollTrigger
    // -------------------------
    ScrollTrigger.create({
      trigger: '#about',
      start: 'top center',
      end: 'bottom top',
      onEnter: () => {
        aboutGroup.visible = true;
        gsap.fromTo(
          aboutGroup.position,
          { z: -5, x: 2 },
          { z: 0, x: 2, duration: 1.5, ease: 'power2.out' }
        );
        gsap.to(material, {
          opacity: 0.18,
          duration: 1.2,
          ease: 'power2.out',
        });
        gsap.to(aboutParticlesMaterial, {
          opacity: 0.55,
          duration: 1.2,
          ease: 'power2.out',
        });
      },
      onLeave: () => {
        gsap.to([material, aboutParticlesMaterial], {
          opacity: 0,
          duration: 0.9,
          ease: 'power2.inOut',
          onComplete: () => {
            aboutGroup.visible = false;
          },
        });
      },
      onEnterBack: () => {
        aboutGroup.visible = true;
        gsap.to(material, {
          opacity: 0.18,
          duration: 0.9,
          ease: 'power2.out',
        });
        gsap.to(aboutParticlesMaterial, {
          opacity: 0.55,
          duration: 0.9,
          ease: 'power2.out',
        });
      },
      onLeaveBack: () => {
        gsap.to([material, aboutParticlesMaterial], {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete: () => {
            aboutGroup.visible = false;
          },
        });
      },
    });

    // -------------------------
    // SKILLS ScrollTrigger
    // -------------------------
    ScrollTrigger.create({
      trigger: '#skills',
      start: 'top 90%',
      end: 'bottom top',
      onEnter: () => {
        gsap.to([material, aboutParticlesMaterial], {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete: () => {
            aboutGroup.visible = false;
          },
        });

        skillsGroup.visible = true;
        gsap.fromTo(
          skillsGroup.position,
          { z: -10, y: -2 },
          { z: 0, y: 0, duration: 1.8, ease: 'power2.out' }
        );
        gsap.to(wireframeMat, {
          opacity: 0.28,
          duration: 1.2,
          ease: 'power2.out',
        });
        gsap.to(pointsMaterial, {
          opacity: 1,
          duration: 1.2,
          ease: 'power2.out',
        });
      },
      onLeave: () => {
        gsap.to([wireframeMat, pointsMaterial], {
          opacity: 0,
          duration: 0.9,
          ease: 'power2.inOut',
          onComplete: () => {
            skillsGroup.visible = false;
          },
        });
      },
      onEnterBack: () => {
        skillsGroup.visible = true;
        gsap.to([wireframeMat, pointsMaterial], {
          opacity: 1,
          duration: 1.0,
          ease: 'power2.out',
        });
      },
      onLeaveBack: () => {
        gsap.to([wireframeMat, pointsMaterial], {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete: () => {
            skillsGroup.visible = false;
          },
        });
      },
    });

    // -------------------------
    // Experience scroll-in animation
    // -------------------------
    const experienceItems = gsap.utils.toArray('.experience-item');
    experienceItems.forEach((item) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    // -------------------------
    // Hero reveal timeline (PAUSED – starts after loader)
    // -------------------------
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(
      'nav',
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power4.out' }
    )
      .fromTo(
        '#hero-badge',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
        '-=0.3'
      )
      .fromTo(
        '#hero-heading',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power4.out' },
        '-=0.1'
      )

      .fromTo(
        '#hero-sub',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out' },
        '-=0.4'
      )

      .fromTo(
        '#hero-cta',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      );

    tl.eventCallback('onComplete', () => {
      gsap.set(['#hero-badge', '#hero-heading', '#hero-sub', '#hero-cta'], {
        opacity: 1,
        clearProps: 'transform',
      });
    });

    // -------------------------
    // BOOT / WARP LOADER SEQUENCE
    // -------------------------
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const vignetteEl = document.getElementById('vignette');

    const loaderObj = { value: 0 };

    const bootTl = gsap.timeline({
      onComplete: () => {
        isLoading = false;

        // Slow the stars down
        gsap.to(speedFactor, {
          value: 1,
          duration: 2.5,
          ease: 'power2.out',
        });

        // Camera FOV to normal
        gsap.to(camera, {
          fov: 75,
          duration: 2,
          ease: 'power2.inOut',
          onUpdate: () => camera.updateProjectionMatrix(),
        });

        // Reset camera position
        gsap.to(camera.position, { x: 0, y: 0, duration: 0.6 });

        // Fade out loader
        gsap.to('#loader', {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          onComplete: () => {
            const loaderEl = document.getElementById('loader');
            if (loaderEl) loaderEl.style.display = 'none';
          },
        });

        // Open up vignette
        if (vignetteEl) {
          vignetteEl.style.background =
            'radial-gradient(circle, transparent 100%, #020617 150%)';
        }

        // Finally show nav + hero
        tl.play();
      },
    });

    bootTl.to(loaderObj, {
      value: 100,
      duration: 3,
      ease: 'expo.inOut',
      onUpdate: () => {
        const val = Math.round(loaderObj.value);
        if (progressBar) {
          progressBar.style.width = `${val}%`;
        }
        if (progressText) {
          progressText.textContent = val < 10 ? `0${val}%` : `${val}%`;
        }
      },
    });

    // -------------------------
    // Resize handler
    // -------------------------
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Recalculate all ScrollTrigger positions after layout settles
    setTimeout(() => ScrollTrigger.refresh(), 200);

    // -------------------------
    // Cleanup
    // -------------------------
    return () => {
      if (animationId !== null) cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      tl.kill();
      bootTl.kill();
      renderer.dispose();
      starsGeometry.dispose();
      geometry.dispose();
      icosaGeometry.dispose();
    };
  }, []);

  return (
    <div className="min-h-[100svh] bg-[#020617] text-slate-300 overflow-x-hidden w-full">
      <main className="relative z-10 overflow-x-hidden w-full">
        {/* Fixed 3D Background Canvas */}
        <canvas
          id="world"
          className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none"
        />

        {/* NEW: Cockpit Vignette Overlay */}
        <div
          id="vignette"
          className="fixed inset-0 w-full h-full z-[1] vignette opacity-100 transition-opacity duration-[2000ms]"
        ></div>

        {/* NEW: Preloader Overlay */}
        <div
          id="loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-end pb-12 pointer-events-none"
        >
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="h-[1px] w-64 bg-slate-800/50 rounded-full overflow-hidden backdrop-blur-sm">
              <div
                id="progress-bar"
                className="h-full bg-cyan-400 w-0 shadow-[0_0_15px_rgba(34,211,238,0.8)]"
              ></div>
            </div>
            <div className="flex justify-between w-64 text-[10px] uppercase tracking-widest text-slate-400 font-mono">
              <span className="animate-pulse">Warp Drive Active</span>
              <span
                id="progress-text"
                className="loader-text text-cyan-400 font-bold"
              >
                00%
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#020617]/70 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(6,182,212,0.5)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.8)] transition-all">
                <span className="font-bold text-sm">K</span>
              </div>
              <span className="font-medium text-sm tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                KARTHIK SRIDHAR
              </span>
            </div>

            <div className="hidden md:flex gap-8 text-xs font-medium tracking-wide text-slate-400 uppercase">
              <a href="#projects" className="hover:text-cyan-400 transition-colors">
                Projects
              </a>
              <a href="#about" className="hover:text-cyan-400 transition-colors">
                About
              </a>
              <a href="#skills" className="hover:text-cyan-400 transition-colors">
                Skills
              </a>
              <a
                href="#experience"
                className="hover:text-cyan-400 transition-colors"
              >
                Experience
              </a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors">
                Contact
              </a>
            </div>

            <a
              href="#contact"
              className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-white hover:bg-white/10 hover:border-cyan-500/50 transition-all"
            >
              <span>Get in touch</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3 h-3"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </nav>

        {/* Hero Section */}
        <section
          id="hero"
          className="min-h-[100svh] md:min-h-screen flex flex-col justify-center items-center relative pt-20 overflow-hidden"
        >
          <div className="text-center max-w-5xl px-6 relative z-10 space-y-8">
            <div
              id="hero-badge"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/20 border border-cyan-800/30 text-cyan-400 text-xs font-medium"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Available for MERN / Frontend Roles
            </div>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl md:text-8xl font-medium tracking-tighter text-white leading-[1]"
            >
              Karthik Sridhar <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 text-glow">
                MERN Stack Developer
              </span>
            </h1>

            <p
              id="hero-sub"
              className="text-lg text-slate-300 max-w-xl mx-auto font-light leading-relaxed"
            >
              Frontend-leaning MERN Developer with 3 years of experience
              building secure, high-performance applications for real government
              &amp; enterprise projects. Specialized in React, Node.js, UI/UX and
              modern web interactions.
            </p>

            <div
              id="hero-cta"
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 opacity-0"
            >
              <a
                href="#projects"
                className="group relative px-8 py-3 bg-white text-black font-medium rounded-full hover:bg-cyan-50 text-sm transition-all overflow-hidden"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <span>View Selected Works</span>
              </a>
              <a
                href="#contact"
                className="px-8 py-3 text-white font-medium rounded-full border border-white/10 hover:bg-white/5 text-sm transition-all hover:border-white/20"
              >
                Contact Me
              </a>
            </div>

          </div>

          <div className="absolute bottom-10 left-0 right-0 w-full px-6 flex justify-between items-end text-slate-600 text-xs tracking-wider uppercase">
            <div className="hidden md:block">Based in India</div>
            <div className="flex flex-col items-center gap-2 animate-bounce opacity-50">
              <span>Scroll</span>
            </div>
            <div className="hidden md:block">MERN Stack Developer</div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-4xl font-medium text-white tracking-tight mb-2">
                  Featured Projects
                </h2>
                <p className="text-slate-400 font-light">
                  A curated selection of my technical work.
                </p>
              </div>
              <a
                href="https://github.com/KarthikSridhar16"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-cyan-400 text-sm hover:text-cyan-300 transition-colors"
              >
                View GitHub
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </a>
            </div>

            {/* 2 x 2 grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Vrumacars – MERN Vehicle Rental */}
              <div className="glass-card rounded-2xl p-1 group relative overflow-hidden spotlight-card">
                <div className="bg-slate-900/50 rounded-xl overflow-hidden h-56 relative border-b border-white/5">
                  <img
                    src={VrumacarsImg}
                    alt="Vrumacars — MERN Vehicle Rental"
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-xs text-white font-medium">
                      MERN App
                    </span>
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-[11px] text-slate-100 font-medium">
                      Live • Production UI
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <div>
                      <h3 className="text-xl font-medium text-white mb-1 group-hover:text-cyan-400 transition-colors">
                        Vrumacars — Vehicle Rental Platform
                      </h3>
                      <p className="text-xs text-slate-500">
                        Full-stack vehicle booking with search, filters & bookings.
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <a
                        href="https://vrumacars.netlify.app/"
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full border border-white/10 text-[11px] text-slate-200 hover:border-cyan-500/60 hover:text-white transition-all"
                      >
                        Live
                      </a>
                      <a
                        href="https://github.com/KarthikSridhar16/vehiclerental_frontend.git"
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full border border-white/10 text-[11px] text-slate-200 hover:border-cyan-500/60 hover:text-white transition-all"
                      >
                        Code
                      </a>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2">
                    Modern rental experience with hero slider, location-based search,
                    responsive layout and booking-ready UI built using React.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="badge-tech">React</span>
                    <span className="badge-tech">Routing</span>
                    <span className="badge-tech">Responsive UI</span>
                  </div>
                </div>
              </div>

              {/* KS MoviePoint */}
              <div className="glass-card rounded-2xl p-1 group relative overflow-hidden spotlight-card">
                <div className="bg-slate-900/50 rounded-xl overflow-hidden h-56 relative border-b border-white/5">
                  <img
                    src={MoviePointerImg}
                    alt="KS MoviePoint"
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-xs text-white font-medium">
                      React App
                    </span>
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-[11px] text-slate-100 font-medium">
                      TMDB API
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <div>
                      <h3 className="text-xl font-medium text-white mb-1 group-hover:text-purple-400 transition-colors">
                        KS MoviePoint — Movie Explorer
                      </h3>
                      <p className="text-xs text-slate-500">
                        Carousel-based movie discovery with filters & trailers.
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <a
                        href="https://movie-revie.netlify.app/"
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full border border-white/10 text-[11px] text-slate-200 hover:border-purple-500/60 hover:text-white transition-all"
                      >
                        Live
                      </a>
                      <a
                        href="https://github.com/KarthikSridhar16/movie-review"
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full border border-white/10 text-[11px] text-slate-200 hover:border-purple-500/60 hover:text-white transition-all"
                      >
                        Code
                      </a>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2">
                    Uses TMDB API to show latest, popular and top-rated movies with
                    search, genre filters, rating filters and glassmorphism UI.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="badge-tech">React</span>
                    <span className="badge-tech">TMDB API</span>
                    <span className="badge-tech">Glass UI</span>
                  </div>
                </div>
              </div>

              {/* SaseFood */}
              <div className="glass-card rounded-2xl p-1 group relative overflow-hidden spotlight-card">
                <div className="bg-slate-900/50 rounded-xl overflow-hidden h-56 relative border-b border-white/5">
                  <img
                    src={SaseFoodImg}
                    alt="SaseFood — Recipe Explorer"
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-xs text-white font-medium">
                      React App
                    </span>
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-[11px] text-slate-100 font-medium">
                      TheMealDB API
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <div>
                      <h3 className="text-xl font-medium text-white mb-1 group-hover:text-emerald-400 transition-colors">
                        SaseFood — Recipe Explorer
                      </h3>
                      <p className="text-xs text-slate-500">
                        Recipe search, filters, favorites & hero animations.
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <a
                        href="https://sasefood.netlify.app/"
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full border border-white/10 text-[11px] text-slate-200 hover:border-emerald-500/60 hover:text-white transition-all"
                      >
                        Live
                      </a>
                      <a
                        href="https://github.com/KarthikSridhar16/recipe-app.git"
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full border border-white/10 text-[11px] text-slate-200 hover:border-emerald-500/60 hover:text-white transition-all"
                      >
                        Code
                      </a>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2">
                    Clean two-column layout with rotating dish hero, recipe details,
                    favorites page and fully responsive UI.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="badge-tech">React</span>
                    <span className="badge-tech">REST API</span>
                    <span className="badge-tech">Responsive Design</span>
                  </div>
                </div>
              </div>

              {/* Secure Password Reset */}
              <div className="glass-card rounded-2xl p-1 group relative overflow-hidden spotlight-card">
                <div className="bg-slate-900/50 rounded-xl overflow-hidden h-56 relative border-b border-white/5">
                  <img
                    src={ResetPasswordImg}
                    alt="Secure Password Reset Flow"
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-xs text-white font-medium">
                      Auth Flow
                    </span>
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-[11px] text-slate-100 font-medium">
                      Node + MongoDB
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <div>
                      <h3 className="text-xl font-medium text-white mb-1 group-hover:text-rose-400 transition-colors">
                        Secure Reset Password Flow
                      </h3>
                      <p className="text-xs text-slate-500">
                        Complete reset flow with email token & protected routes.
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <a
                        href="https://reset-passwor.netlify.app/login"
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full border border-white/10 text-[11px] text-slate-200 hover:border-rose-500/60 hover:text-white transition-all"
                      >
                        Live
                      </a>
                      <a
                        href="https://github.com/KarthikSridhar16/password-reset-frontend.git"
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full border border-white/10 text-[11px] text-slate-200 hover:border-rose-500/60 hover:text-white transition-all"
                      >
                        Code
                      </a>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2">
                    Login/forgot-password UI with email verification, JWT-style token
                    validation and secure password update screens.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="badge-tech">React</span>
                    <span className="badge-tech">Node.js</span>
                    <span className="badge-tech">MongoDB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* About Section */}
        <section id="about" className="overflow-hidden pt-32 pr-6 pb-32 pl-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Code-style card (left) */}
            <div className="order-2 lg:order-1 relative">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full glass-card p-6 rounded-xl border border-white/10 z-10">
                  <div className="flex gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  </div>
                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex">
                      <span className="text-purple-400 w-8">01</span>
                      <span className="text-pink-400">const</span>
                      <span className="text-blue-300 ml-2">developer</span>
                      <span className="text-white ml-2">=</span>
                      <span className="text-white ml-2">{'{'}</span>
                    </div>
                    <div className="flex pl-8">
                      <span className="text-purple-400 w-8">02</span>
                      <span className="text-slate-400">name:</span>
                      <span className="text-green-300 ml-2">
                        {' '}
                        'Karthik Sridhar'
                      </span>
                      ,
                    </div>
                    <div className="flex pl-8">
                      <span className="text-purple-400 w-8">03</span>
                      <span className="text-slate-400">focus:</span>
                      <span className="text-green-300 ml-2">'MERN Stack'</span>,
                    </div>
                    <div className="flex pl-8">
                      <span className="text-purple-400 w-8">04</span>
                      <span className="text-slate-400">passion:</span>
                      <span className="text-green-300 ml-2">'Clean UI'</span>
                    </div>
                    <div className="flex">
                      <span className="text-purple-400 w-8">05</span>
                      <span className="text-white">{"};"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text content (right) */}
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-medium text-white tracking-tight mb-8">
                About The Developer
              </h2>

              <div className="space-y-6 text-lg text-slate-400 font-light leading-relaxed">
                <p>
                  I&apos;m a MERN Stack Developer with
                  3 years of hands-on experience delivering secure, scalable features
                  for Department of Post projects including IPPB e-Passbook, RICT and
                  ECMS. I bring concepts to life through meticulous design and clean
                  code, focusing on responsive, user-centric experiences that align with
                  both client goals and real user needs. My work blends clean UI,
                  structured backend logic and real-world problem solving—from OTP and
                  session management to dashboards and API integrations. I&apos;m
                  dedicated to crafting interfaces that are visually polished yet
                  intuitively functional, using modern React ecosystems and web
                  technologies to build solutions that are reliable, scalable and easy
                  to use. By integrating user feedback and data into my process, I
                  continuously refine what I build so that each project not only works
                  well in production, but genuinely makes life easier for end users.
                </p>
              </div>

              {/* Download CV button */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={ResumePDF}
                  download
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-sm font-medium text-white shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.02] transition-transform transition-shadow duration-300"
                >
                  <span>Download CV</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path d="M12 3v14" />
                    <path d="m7 12 5 5 5-5" />
                    <path d="M5 19h14" />
                  </svg>
                </a>
              </div>

              {/* Stats */}
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/5 pt-8">
                <div>
                  <span className="block text-4xl font-semibold text-white mb-1">
                    3+
                  </span>
                  <span className="text-sm text-slate-500 uppercase tracking-wider">
                    Years Exp
                  </span>
                </div>
                <div>
                  <span className="block text-4xl font-semibold text-white mb-1">
                    10+
                  </span>
                  <span className="text-sm text-slate-500 uppercase tracking-wider">
                    Projects
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Skills Section */}
        <section className="overflow-hidden pt-32 pb-32 relative" id="skills">
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/70 via-transparent to-[#020617]/70 z-10 pointer-events-none"></div>

          <div className="flex flex-col min-h-[60vh] max-w-7xl z-20 mr-auto ml-auto pr-6 pl-6 relative items-center justify-center">
            {/* Heading */}
            <div className="text-center mb-20 relative">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-medium mb-8 backdrop-blur-md hover:bg-white/10 transition-colors cursor-default shadow-lg shadow-black/20">
                <span>🤝</span> What I Bring to the Table
              </div>
              <h2 className="text-5xl md:text-6xl font-semibold text-white tracking-tighter drop-shadow-2xl">
                How I Can Contribute &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                  My Key Skills
                </span>
              </h2>
            </div>

            {/* Skill cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {/* FRONTEND */}
              <div className="group relative flex flex-col items-center justify-between p-8 min-h-[340px] rounded-[50px] bg-[#0b101b]/60 border border-white/5 backdrop-blur-sm hover:bg-[#0b101b]/80 hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* big icon */}
                <div className="relative z-10 w-24 h-24 mb-6 flex items-center justify-center text-cyan-300 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12 filter drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-full h-full"
                  >
                    <circle cx="12" cy="12" r="1"></circle>
                    <path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"></path>
                    <path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"></path>
                  </svg>
                </div>

                {/* title */}
                <div className="relative z-10 text-center">
                  <h3 className="text-white font-semibold text-lg tracking-wide">
                    Frontend
                  </h3>
                  <p className="text-slate-400 text-sm font-medium mt-1">
                    React · Angular · HTML · CSS · JavaScript · TypeScript
                  </p>
                </div>

                {/* logos */}
                <div className="relative z-10 mt-6 flex flex-wrap justify-center gap-3">
                  {[
                    { src: ReactLogo, alt: 'React' },
                    { src: AngularLogo, alt: 'Angular' },
                    { src: HtmlLogo, alt: 'HTML' },
                    { src: CssLogo, alt: 'CSS' },
                    { src: JsLogo, alt: 'JavaScript' },
                    { src: TsLogo, alt: 'TypeScript' },
                  ].map((logo) => (
                    <div
                      key={logo.alt}
                      className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="w-5 h-5 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* BACKEND */}
              <div className="group relative flex flex-col items-center justify-between p-8 min-h-[340px] rounded-[50px] bg-[#0b101b]/60 border border-white/5 backdrop-blur-sm hover:bg-[#0b101b]/80 hover:border-emerald-500/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10 w-24 h-24 mb-6 flex items-center justify-center text-emerald-400 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 filter drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-full h-full"
                  >
                    <rect x="3" y="4" width="18" height="7" rx="2"></rect>
                    <rect x="3" y="13" width="18" height="7" rx="2"></rect>
                    <path d="M7 9h.01"></path>
                    <path d="M7 18h.01"></path>
                  </svg>
                </div>

                <div className="relative z-10 text-center">
                  <h3 className="text-white font-semibold text-lg tracking-wide">
                    Backend &amp; APIs
                  </h3>
                  <p className="text-slate-400 text-sm font-medium mt-1">
                    Node.js · Express.js · Next.js · Java (basics)
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap justify-center gap-3">
                  {[
                    { src: NodeLogo, alt: 'Node.js' },
                    { src: ExpressLogo, alt: 'Express.js' },
                    { src: NextLogo, alt: 'Next.js' },
                    { src: JavaLogo, alt: 'Java' },
                  ].map((logo) => (
                    <div
                      key={logo.alt}
                      className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="w-5 h-5 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* DATABASES */}
              <div className="group relative flex flex-col items-center justify-between p-8 min-h-[340px] rounded-[50px] bg-[#0b101b]/60 border border-white/5 backdrop-blur-sm hover:bg-[#0b101b]/80 hover:border-purple-400/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10 w-24 h-24 mb-6 flex items-center justify-center text-slate-200 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-full h-full"
                  >
                    <ellipse cx="12" cy="5" rx="7" ry="3"></ellipse>
                    <path d="M5 5v14c0 1.66 3.13 3 7 3s7-1.34 7-3V5"></path>
                    <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3"></path>
                  </svg>
                </div>

                <div className="relative z-10 text-center">
                  <h3 className="text-white font-semibold text-lg tracking-wide">
                    Databases
                  </h3>
                  <p className="text-slate-400 text-sm font-medium mt-1">
                    MongoDB · MySQL · Oracle DB
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap justify-center gap-3">
                  {[
                    { src: MongoLogo, alt: 'MongoDB' },
                    { src: MysqlLogo, alt: 'MySQL' },
                    { src: OracleLogo, alt: 'Oracle DB' },
                  ].map((logo) => (
                    <div
                      key={logo.alt}
                      className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="w-5 h-5 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* TOOLS */}
              <div className="group relative flex flex-col items-center justify-between p-8 min-h-[340px] rounded-[50px] bg-[#0b101b]/60 border border-white/5 backdrop-blur-sm hover:bg-[#0b101b]/80 hover:border-red-500/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10 w-24 h-24 mb-6 flex items-center justify-center text-red-500 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12 filter drop-shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-full h-full"
                  >
                    <line x1="6" x2="6" y1="3" y2="15"></line>
                    <circle cx="18" cy="6" r="3"></circle>
                    <circle cx="6" cy="18" r="3"></circle>
                    <path d="M18 9a9 9 0 0 1-9 9"></path>
                  </svg>
                </div>

                <div className="relative z-10 text-center">
                  <h3 className="text-white font-semibold text-lg tracking-wide">
                    Tools &amp; Collaboration
                  </h3>
                  <p className="text-slate-400 text-sm font-medium mt-1">
                    Git · GitHub · Docker · Jira · Postman
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap justify-center gap-3">
                  {[
                    { src: GitLogo, alt: 'Git' },
                    { src: GithubLogo, alt: 'GitHub' },
                    { src: DockerLogo, alt: 'Docker' },
                    { src: JiraLogo, alt: 'Jira' },
                    { src: PostmanLogo, alt: 'Postman' },
                  ].map((logo) => (
                    <div
                      key={logo.alt}
                      className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="w-5 h-5 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Experience Section */}
        <section id="experience" className="py-32 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-medium text-white tracking-tight mb-12 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-cyan-500"></span> Career Path
            </h2>

            <div className="space-y-12 border-l border-white/10 ml-3 pl-8 relative">
              <div className="relative group experience-item">
                <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-2 border-slate-700 bg-[#020617] group-hover:border-cyan-500 group-hover:bg-cyan-500/20 transition-all"></span>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                  <h3 className="text-xl font-medium text-white group-hover:text-cyan-400 transition-colors">
                    System Associate
                  </h3>
                  <span className="text-sm text-slate-500 font-mono">
                    2024 — Present
                  </span>
                </div>
                <div className="text-sm font-medium text-slate-400 mb-4">
                  Terafence Pvt. Ltd.
                </div>
                <p className="text-slate-400 font-light leading-relaxed">
                  Delivering secure and scalable features for IPPB e-Passbook,
                  RICT and ECMS. Implemented OTP &amp; session management,
                  reCAPTCHA flows, UI enhancements, GST-related updates and
                  production issue fixes for Department of Post projects.
                </p>
              </div>

              <div className="relative group experience-item">
                <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-2 border-slate-700 bg-[#020617] group-hover:border-cyan-500 group-hover:bg-cyan-500/20 transition-all"></span>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                  <h3 className="text-xl font-medium text-white group-hover:text-cyan-400 transition-colors">
                    Technology Support Executive 
                  </h3>
                  <span className="text-sm text-slate-500 font-mono">
                    2021 — 2023
                  </span>
                </div>
                <div className="text-sm font-medium text-slate-400 mb-4">
                  Infosys
                </div>
                <p className="text-slate-400 font-light leading-relaxed">
                  Worked on React-based UI development by supporting existing features, handling basic UI changes, and performing manual testing and bug tracking using Jira. Assisted development by identifying and fixing UI issues to ensure smooth application functionality. Also supported application by troubleshooting functional issues and maintaining stable, high-quality delivery of business processes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <h2 className="text-5xl md:text-6xl font-medium text-white tracking-tighter mb-8">
              Let's work <br /> <span className="text-slate-600">together.</span>
            </h2>
            <p className="text-lg text-slate-400 mb-12 font-light">
              Have a project in mind? I'm always interested in hearing about new
              ideas, dashboards and web experiences I can help bring to life.
            </p>
            <a
              href="mailto:sritherna@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-medium rounded-full hover:scale-105 transition-transform"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
              </svg>
              sritherna@gmail.com
            </a>

            <div className="mt-20 flex justify-center gap-8">
              <a
                href="https://github.com/KarthikSridhar16"
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/karthiksridharn"
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
            </div>
          </div>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[300px] bg-cyan-900/20 blur-[100px] rounded-full pointer-events-none overflow-hidden"></div>
        </section>

        <footer className="py-8 border-t border-white/5 text-center">
          <p className="text-slate-600 text-xs">
            © 2025 Karthik Sridhar. Crafted with Three.js &amp; Tailwind.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
