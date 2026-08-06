import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { clientData } from './data/portfolioData';
import Navigation from './components/Navigation';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';

gsap.registerPlugin(ScrollTrigger);

/**
 * App
 * ------------------------------------------------------------------
 * Orchestrator: owns the theme state, the Three.js background scene
 * (warp starfield → torus knot → skills globe), the boot loader
 * sequence and every GSAP animation system. Section components are
 * purely presentational — they expose ids/classes that the effects
 * below target:
 *
 *   #hero-badge / .hero-letter / #typewriter / #hero-sub / #hero-cta
 *   .gs-reveal          → ScrollTrigger.batch pop-ins
 *   .experience-item    → individual scroll fade-ups
 *   .spotlight-card     → cursor-following glow (--x / --y)
 *   .magnetic           → magnetic hover buttons
 *   .counter            → animated number counters
 * ------------------------------------------------------------------
 */

/* Three.js palette per theme. AdditiveBlending looks great on dark
   backgrounds but washes out on light ones, so blending swaps too. */
const THREE_THEMES = {
  dark: {
    fog: 0x020617,
    stars: 0x38bdf8,
    torus: 0x22d3ee,
    aboutParticles: 0xffffff,
    wireframe: 0x22d3ee,
    globeDots: 0x22d3ee,
    starBlending: THREE.AdditiveBlending,
  },
  // Light = "warm studio": teal accents on warm stone paper
  light: {
    fog: 0xf4f2ed,
    stars: 0x0f766e,
    torus: 0x0d9488,
    aboutParticles: 0x57534e,
    wireframe: 0x0d9488,
    globeDots: 0x0f766e,
    starBlending: THREE.NormalBlending,
  },
};

/* Status lines cycled by the loader as progress advances */
const BOOT_STATUSES = [
  'Igniting thrusters',
  'Calibrating warp field',
  'Entering hyperspace',
  'Arrival imminent',
];

const App = () => {
  // -------------------------
  // THEME STATE
  // -------------------------
  const [theme, setTheme] = useState(
    () => localStorage.getItem('ks-theme') || 'dark'
  );

  // Mutable handle to Three.js materials so the theme effect can
  // recolor the scene without rebuilding it (which would replay the loader).
  const threeRef = useRef(null);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  // Apply theme to <html data-theme> + persist
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ks-theme', theme);

    // Recolor the live Three.js scene
    const three = threeRef.current;
    if (three) {
      const palette = THREE_THEMES[theme];
      three.scene.fog.color.setHex(palette.fog);
      three.starsMaterial.color.setHex(palette.stars);
      three.starsMaterial.blending = palette.starBlending;
      three.starsMaterial.needsUpdate = true;
      three.torusMaterial.color.setHex(palette.torus);
      three.aboutParticlesMaterial.color.setHex(palette.aboutParticles);
      three.wireframeMat.color.setHex(palette.wireframe);
      three.pointsMaterial.color.setHex(palette.globeDots);
    }
  }, [theme]);

  // -------------------------
  // MAIN ANIMATION EFFECT (runs once)
  // -------------------------
  useEffect(() => {
    const initialPalette =
      THREE_THEMES[document.documentElement.dataset.theme] || THREE_THEMES.dark;

    // -------------------------
    // Spotlight hover on cards
    // -------------------------
    const spotlightHandlers = [];
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      const handleMove = (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--y', `${e.clientY - rect.top}px`);
      };
      card.addEventListener('mousemove', handleMove);
      spotlightHandlers.push({ card, handleMove });
    });

    // -------------------------
    // Magnetic buttons
    // -------------------------
    const magneticHandlers = [];
    document.querySelectorAll('.magnetic').forEach((btn) => {
      const move = (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.3, ease: 'power2.out' });
      };
      const leave = () =>
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      btn.addEventListener('mousemove', move);
      btn.addEventListener('mouseleave', leave);
      magneticHandlers.push({ btn, move, leave });
    });

    // -------------------------
    // THREE.js Setup
    // -------------------------
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(initialPalette.fog, 0.02);

    // Wide FOV during the warp, eased to 75 after boot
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
      color: initialPalette.stars,
      transparent: true,
      opacity: 0.85,
      blending: initialPalette.starBlending,
    });
    const starField = new THREE.Points(starsGeometry, starsMaterial);
    heroGroup.add(starField);
    scene.add(heroGroup);

    // -------------------------
    // ABOUT GROUP (torus knot + dust)
    // -------------------------
    const aboutGroup = new THREE.Group();
    const geometry = new THREE.TorusKnotGeometry(2, 0.6, 150, 20);
    const torusMaterial = new THREE.MeshBasicMaterial({
      color: initialPalette.torus,
      wireframe: true,
      transparent: true,
      opacity: 0,
    });
    const torusKnot = new THREE.Mesh(geometry, torusMaterial);
    aboutGroup.add(torusKnot);

    const aboutParticlesGeo = new THREE.BufferGeometry();
    const aboutPCount = 200;
    const aboutPPos = new Float32Array(aboutPCount * 3);
    for (let i = 0; i < aboutPCount * 3; i++) {
      aboutPPos[i] = (Math.random() - 0.5) * 8;
    }
    aboutParticlesGeo.setAttribute('position', new THREE.BufferAttribute(aboutPPos, 3));
    const aboutParticlesMaterial = new THREE.PointsMaterial({
      color: initialPalette.aboutParticles,
      size: 0.02,
      transparent: true,
      opacity: 0,
    });
    const aboutParticles = new THREE.Points(aboutParticlesGeo, aboutParticlesMaterial);
    aboutGroup.add(aboutParticles);

    aboutGroup.position.set(2, 0, -5);
    aboutGroup.visible = false;
    scene.add(aboutGroup);

    // -------------------------
    // SKILLS GLOBE (icosahedron)
    // -------------------------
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

    const skillsGroup = new THREE.Group();
    const icosaGeometry = new THREE.IcosahedronGeometry(3.5, 2);

    const wireframeGeo = new THREE.WireframeGeometry(icosaGeometry);
    const wireframeMat = new THREE.LineBasicMaterial({
      color: initialPalette.wireframe,
      transparent: true,
      opacity: 0,
    });
    skillsGroup.add(new THREE.LineSegments(wireframeGeo, wireframeMat));

    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(icosaGeometry.attributes.position.array, 3)
    );
    const pointsMaterial = new THREE.PointsMaterial({
      color: initialPalette.globeDots,
      size: 0.09,
      transparent: true,
      opacity: 0,
      map: getDotTexture(),
      alphaTest: 0.5,
    });
    skillsGroup.add(new THREE.Points(pointsGeometry, pointsMaterial));

    skillsGroup.position.set(0, -2, -10);
    skillsGroup.visible = false;
    scene.add(skillsGroup);

    // Expose materials to the theme effect
    threeRef.current = {
      scene,
      starsMaterial,
      torusMaterial,
      aboutParticlesMaterial,
      wireframeMat,
      pointsMaterial,
    };

    // -------------------------
    // ANIMATION LOOP / LOADER STATE
    // -------------------------
    const clock = new THREE.Clock();
    let mouseX = 0;
    let mouseY = 0;
    let animationId = null;
    let isLoading = true;
    const speedFactor = { value: 10 }; // warp speed during boot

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
          if (positionsArr[i * 3 + 2] > 10) positionsArr[i * 3 + 2] = -40;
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
        gsap.to(torusMaterial, { opacity: 0.18, duration: 1.2, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(aboutParticlesMaterial, { opacity: 0.55, duration: 1.2, ease: 'power2.out', overwrite: 'auto' });
      },
      onLeave: () => {
        gsap.to([torusMaterial, aboutParticlesMaterial], {
          opacity: 0,
          duration: 0.9,
          ease: 'power2.inOut',
          overwrite: 'auto',
          onComplete: () => { aboutGroup.visible = false; },
        });
      },
      onEnterBack: () => {
        aboutGroup.visible = true;
        gsap.to(torusMaterial, { opacity: 0.18, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(aboutParticlesMaterial, { opacity: 0.55, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
      },
      onLeaveBack: () => {
        gsap.to([torusMaterial, aboutParticlesMaterial], {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          overwrite: 'auto',
          onComplete: () => { aboutGroup.visible = false; },
        });
      },
    });

    // -------------------------
    // SKILLS ScrollTrigger
    // -------------------------
    // end 'bottom 30%' (was 'bottom top') so the globe fades out
    // BEFORE the Experience section fills the viewport, and all
    // tweens use overwrite:'auto' so fast up/down scrolling can't
    // leave materials stuck between conflicting animations.
    ScrollTrigger.create({
      trigger: '#skills',
      start: 'top 90%',
      end: 'bottom 30%',
      onEnter: () => {
        gsap.to([torusMaterial, aboutParticlesMaterial], {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
          overwrite: 'auto',
          onComplete: () => { aboutGroup.visible = false; },
        });

        skillsGroup.visible = true;
        gsap.fromTo(
          skillsGroup.position,
          { z: -10, y: -2 },
          { z: 0, y: 0, duration: 1.8, ease: 'power2.out' }
        );
        gsap.to(wireframeMat, { opacity: 0.28, duration: 1.2, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(pointsMaterial, { opacity: 1, duration: 1.2, ease: 'power2.out', overwrite: 'auto' });
      },
      onLeave: () => {
        gsap.to([wireframeMat, pointsMaterial], {
          opacity: 0,
          duration: 0.9,
          ease: 'power2.inOut',
          overwrite: 'auto',
          onComplete: () => { skillsGroup.visible = false; },
        });
      },
      onEnterBack: () => {
        skillsGroup.visible = true;
        // Restore DESIGN opacities (wireframe 0.28, dots 1) — the old
        // code pushed both to 1, which made the globe glare harshly
        // when scrolling back up.
        gsap.to(wireframeMat, { opacity: 0.28, duration: 1.0, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(pointsMaterial, { opacity: 1, duration: 1.0, ease: 'power2.out', overwrite: 'auto' });
      },
      onLeaveBack: () => {
        gsap.to([wireframeMat, pointsMaterial], {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          overwrite: 'auto',
          onComplete: () => { skillsGroup.visible = false; },
        });
      },
    });

    // -------------------------
    // Experience scroll-in animation (individual triggers)
    // -------------------------
    gsap.utils.toArray('.experience-item').forEach((item) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none none' },
        }
      );
    });

    // -------------------------
    // gs-reveal batch pop-ins (section headers, cards, chips...)
    // -------------------------
    gsap.set('.gs-reveal', { y: 40, opacity: 0, scale: 0.95 });
    ScrollTrigger.batch('.gs-reveal', {
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1, y: 0, scale: 1,
          stagger: 0.12, duration: 0.8, ease: 'back.out(1.2)', overwrite: true,
        }),
      onEnterBack: (batch) =>
        gsap.to(batch, {
          opacity: 1, y: 0, scale: 1,
          stagger: 0.12, duration: 0.8, ease: 'back.out(1.2)', overwrite: true,
        }),
      start: 'top 88%',
    });

    // -------------------------
    // Mobile About: photo fades/scales away behind the content
    // as it scrolls up (scrubbed). Desktop keeps the side-by-side
    // layout, so this only registers below the lg breakpoint.
    // -------------------------
    const mm = gsap.matchMedia();
    mm.add('(max-width: 1023px)', () => {
      gsap.fromTo(
        '#about-photo',
        { opacity: 1, scale: 1, y: 0 },
        {
          opacity: 0,
          scale: 0.9,
          y: 50,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about-text',
            start: 'top 80%',
            end: 'top 15%',
            scrub: true,
          },
        }
      );
    });

    // -------------------------
    // Animated stat counters
    // -------------------------
    gsap.utils.toArray('.counter').forEach((el) => {
      const target = Number(el.dataset.target) || 0;
      const suffix = el.dataset.suffix || '';
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        snap: { val: 1 },
        onUpdate: () => { el.textContent = `${Math.round(obj.val)}${suffix}`; },
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    });

    // -------------------------
    // Typewriter — cycles roles in the hero heading
    // -------------------------
    const typewriterEl = document.getElementById('typewriter');
    const roles = clientData.roles;
    let twTimeout = null;
    let twActive = false;

    const typewriter = (roleIndex, charIndex, deleting) => {
      if (!twActive || !typewriterEl) return;
      const word = roles[roleIndex];

      if (!deleting) {
        typewriterEl.textContent = word.slice(0, charIndex + 1);
        if (charIndex + 1 === word.length) {
          twTimeout = setTimeout(() => typewriter(roleIndex, charIndex, true), 2200);
        } else {
          twTimeout = setTimeout(() => typewriter(roleIndex, charIndex + 1, false), 65);
        }
      } else {
        typewriterEl.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          const next = (roleIndex + 1) % roles.length;
          twTimeout = setTimeout(() => typewriter(next, 0, false), 350);
        } else {
          twTimeout = setTimeout(() => typewriter(roleIndex, charIndex - 1, true), 35);
        }
      }
    };

    const startTypewriter = () => {
      twActive = true;
      // Begin by deleting the statically-rendered title, then cycle
      typewriter(0, roles[0].length, true);
    };

    // -------------------------
    // Hero reveal timeline (PAUSED — starts after loader)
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
      // Letter-staggered name reveal
      .fromTo(
        '.hero-letter',
        { opacity: 0, y: 70, rotateX: -90 },
        { opacity: 1, y: 0, rotateX: 0, stagger: 0.035, duration: 0.7, ease: 'back.out(1.7)' },
        '-=0.1'
      )
      // Role line (typewriter) — hidden during the loader because the
      // fromTo's immediateRender applies the "from" state at creation
      .fromTo(
        '#hero-role',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.35'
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
      )
      // Bottom strip (Based in India / Scroll / role) — also kept
      // invisible until the reveal so the loader screen stays clean
      .fromTo(
        '#hero-strip',
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.2'
      );

    tl.eventCallback('onComplete', () => {
      gsap.set(['#hero-badge', '#hero-role', '#hero-sub', '#hero-cta', '#hero-strip'], {
        opacity: 1,
        clearProps: 'transform',
      });
      startTypewriter();
    });

    // -------------------------
    // BOOT / WARP LOADER SEQUENCE
    // -------------------------
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const statusText = document.getElementById('loader-status');
    const vignetteEl = document.getElementById('vignette');
    const flashEl = document.getElementById('warp-flash');

    const loaderObj = { value: 0 };

    const bootTl = gsap.timeline({
      onComplete: () => {
        isLoading = false;

        // Warp-exit flash
        if (flashEl) {
          gsap.fromTo(
            flashEl,
            { opacity: 0 },
            { opacity: 0.7, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.in' }
          );
        }

        // Slow the stars down
        gsap.to(speedFactor, { value: 1, duration: 2.5, ease: 'power2.out' });

        // Camera FOV back to normal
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

        // Open up the vignette
        if (vignetteEl) {
          vignetteEl.style.background =
            'radial-gradient(circle, transparent 100%, var(--bg) 150%)';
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
        if (progressBar) progressBar.style.width = `${val}%`;
        if (progressText) progressText.textContent = val < 10 ? `0${val}%` : `${val}%`;
        // Cycle the status line at 0/30/60/85%
        if (statusText) {
          const stage = val >= 85 ? 3 : val >= 60 ? 2 : val >= 30 ? 1 : 0;
          if (statusText.dataset.stage !== String(stage)) {
            statusText.dataset.stage = String(stage);
            statusText.textContent = BOOT_STATUSES[stage];
          }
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
    const refreshTimeout = setTimeout(() => ScrollTrigger.refresh(), 200);

    // -------------------------
    // Cleanup
    // -------------------------
    return () => {
      if (animationId !== null) cancelAnimationFrame(animationId);
      clearTimeout(refreshTimeout);
      twActive = false;
      if (twTimeout) clearTimeout(twTimeout);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      spotlightHandlers.forEach(({ card, handleMove }) =>
        card.removeEventListener('mousemove', handleMove)
      );
      magneticHandlers.forEach(({ btn, move, leave }) => {
        btn.removeEventListener('mousemove', move);
        btn.removeEventListener('mouseleave', leave);
      });
      mm.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
      tl.kill();
      bootTl.kill();
      renderer.dispose();
      starsGeometry.dispose();
      geometry.dispose();
      icosaGeometry.dispose();
      threeRef.current = null;
    };
  }, []);

  return (
    <div className="min-h-[100svh] overflow-x-hidden w-full"
         style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      <main className="relative z-10 overflow-x-hidden w-full">
        {/* Fixed 3D Background Canvas */}
        <canvas
          id="world"
          className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none"
        />

        {/* Cockpit Vignette Overlay */}
        <div
          id="vignette"
          className="fixed inset-0 w-full h-full z-[1] vignette opacity-100 transition-opacity duration-[2000ms]"
        />

        {/* Warp-exit flash */}
        <div
          id="warp-flash"
          className="fixed inset-0 z-[99] bg-cyan-100 opacity-0 pointer-events-none"
        />

        {/* Preloader Overlay */}
        <div
          id="loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-end pb-12 pointer-events-none"
        >
          <div className="relative z-10 flex flex-col items-center gap-4">
            {/* Monogram */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg animate-pulse"
              style={{ backgroundImage: 'var(--btn-grad)', boxShadow: '0 0 30px var(--glow)' }}
            >
              KS
            </div>

            <div className="flex flex-col items-center gap-2">
              <div
                className="h-[2px] w-64 rounded-full overflow-hidden backdrop-blur-sm"
                style={{ backgroundColor: 'var(--border-strong)' }}
              >
                <div
                  id="progress-bar"
                  className="h-full w-0"
                  style={{
                    backgroundImage: 'var(--btn-grad)',
                    boxShadow: '0 0 15px var(--glow)',
                  }}
                />
              </div>
              <div className="flex justify-between w-64 text-[10px] uppercase tracking-widest t-faint font-mono">
                <span id="loader-status" className="animate-pulse">
                  {BOOT_STATUSES[0]}
                </span>
                <span
                  id="progress-text"
                  className="loader-text font-bold"
                  style={{ color: 'var(--accent)' }}
                >
                  00%
                </span>
              </div>
            </div>
          </div>
        </div>

        <Navigation theme={theme} onToggleTheme={toggleTheme} />
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </div>
  );
};

export default App;
