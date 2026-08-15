/* ============================================================
   INDIA 2.0 — script.js
   Vanilla JS + GSAP/ScrollTrigger + Lenis + Lucide icons.
   All editable configuration lives in CONFIG below.
   ============================================================ */

const CONFIG = {
  heroVideo: "assets/videos/india-2.0.mp4",
  heroPoster: "assets/images/hero-india.jpg",
  images: {
    dawn: "assets/images/hero-india.jpg",
    green: "assets/images/green-india.jpg",
    digital: "assets/images/digital-india.jpg",
    growing: "assets/images/growing-india.jpg",
    independence: "assets/images/independence-final.jpg",
    creator: "assets/images/india-vision.jpg"
  },
  // Optional: drop a file at assets/audio/background-music.mp3 to power "Experience Mode".
  music: "assets/audio/background-music.mp3",

  creator: {
    name: "SATHISH",
    role: "Student · Developer · AI Enthusiast · Creator",
    bio: "\u201CI believe technology isn't just about building software. It is about building possibilities.\u201D",
    stats: { projects: 12, technologies: 12, ideas: 30, dreams: 1 }
  },

  // Fill these in with real links before you deploy.
  social: {
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    whatsapp: "https://wa.me/?text=",
    siteUrl: window.location.href
  }
};

/* ------------------------------------------------------------
   Helpers
   ------------------------------------------------------------ */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

function toast(msg, ms = 2600) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('is-visible'), ms);
}

/* ============================================================
   1. LOADER
   ============================================================ */
function runLoader() {
  const loader = $('#loader');
  const pctEl = $('#loader-pct-num');
  const wave = $('#loader-wave');
  if (!loader) return Promise.resolve();

  return new Promise((resolve) => {
    let pct = 0;
    const duration = prefersReducedMotion ? 300 : 1900;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      pct = Math.min(100, Math.round((elapsed / duration) * 100));
      pctEl.textContent = String(pct).padStart(2, '0');
      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        finish();
      }
    }
    requestAnimationFrame(tick);

    function finish() {
      setTimeout(() => {
        if (window.gsap) {
          gsap.timeline()
            .to('.loader-chakra-wrap', { scale: 1.4, opacity: 0, duration: .5, ease: 'power2.in' })
            .set(wave, { display: 'block' })
            .fromTo(wave, { xPercent: -105 }, { xPercent: 105, duration: .7, ease: 'power2.inOut' }, '-=.15')
            .add(() => loader.classList.add('is-hidden'), '-=.35')
            .to(wave, { opacity: 0, duration: .3 }, '-=.1')
            .add(resolve);
        } else {
          loader.classList.add('is-hidden');
          resolve();
        }
      }, 260);
    }
  });
}

/* ============================================================
   2. CUSTOM CURSOR
   ============================================================ */
function initCursor() {
  if (isTouch) { document.body.classList.add('no-custom-cursor'); return; }

  const dot = $('#cursor-dot');
  const ring = $('#cursor-ring');
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
  });

  (function raf() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(raf);
  })();

  const interactiveSel = 'a, button, .story-card, .vision-card, .pcard, input, select, [data-cursor="interactive"]';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSel)) ring.classList.add('is-active');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSel)) ring.classList.remove('is-active');
  });

  document.addEventListener('mousedown', (e) => {
    const r = document.createElement('div');
    r.className = 'ripple';
    r.style.left = e.clientX + 'px';
    r.style.top = e.clientY + 'px';
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 650);
  });
}

/* ============================================================
   3. AMBIENT PARTICLE FIELD (canvas)
   ============================================================ */
function initParticles() {
  const canvas = $('#particle-canvas');
  if (!canvas || prefersReducedMotion) { if (canvas) canvas.style.display = 'none'; return; }
  const ctx = canvas.getContext('2d');
  const colors = ['#e9c26a', '#ff9a3c', '#eef1f6', '#2fbf6f', '#2f5fdc'];
  let particles = [];
  let w, h, running = true;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  function spawn() {
    const count = Math.min(60, Math.floor((w * h) / 32000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + .4,
      c: colors[Math.floor(Math.random() * colors.length)],
      vy: -(Math.random() * .18 + .04),
      vx: (Math.random() - .5) * .08,
      a: Math.random() * .5 + .15
    }));
  }
  function draw() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c;
      ctx.globalAlpha = p.a;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize(); spawn(); draw();
  window.addEventListener('resize', () => { resize(); spawn(); });

  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) draw();
  });
}

/* ============================================================
   4. SMOOTH SCROLL (Lenis) + GSAP ScrollTrigger wiring
   ============================================================ */
function initSmoothScroll() {
  if (prefersReducedMotion || typeof Lenis === 'undefined') return null;
  const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  if (window.gsap && window.ScrollTrigger) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  return lenis;
}

/* ============================================================
   5. NAVBAR
   ============================================================ */
function initNavbar() {
  const nav = $('#navbar');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const hamburger = $('#hamburger');
  const mobileNav = $('#mobile-nav');
  hamburger.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', String(open));
  });
  $$('#mobile-nav a').forEach(a => a.addEventListener('click', () => {
    mobileNav.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
  }));

  // active-link highlight
  const sections = $$('main section[id], #hero');
  if (window.IntersectionObserver) {
    const links = $$('.nav-links a');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`));
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach(s => io.observe(s));
  }
}

/* ============================================================
   6. HERO: video fallback, parallax, mouse glow
   ============================================================ */
function initHero() {
  const video = $('#hero-video');
  const fallback = $('#hero-fallback-img');
  const playBtn = $('#btn-play-video');

  if (video) {
    const playPromise = video.play();
    if (playPromise && playPromise.catch) {
      playPromise.catch(() => {
        video.classList.add('hidden');
        fallback.classList.remove('hidden');
        playBtn.classList.remove('hidden');
      });
    }
    video.addEventListener('error', () => {
      video.classList.add('hidden');
      fallback.classList.remove('hidden');
    });
  }
  playBtn?.addEventListener('click', () => {
    video.classList.remove('hidden');
    fallback.classList.add('hidden');
    video.play();
    playBtn.classList.add('hidden');
  });

  $('#btn-enter-experience')?.addEventListener('click', () => openExperience());

  if (!isTouch && !prefersReducedMotion) {
    const glow = $('#hero-glow');
    const hero = $('#hero');
    const content = $('.hero-content');
    hero.addEventListener('mousemove', (e) => {
      const { innerWidth: w, innerHeight: h } = window;
      const dx = (e.clientX - w / 2) / w;
      const dy = (e.clientY - h / 2) / h;
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      if (window.gsap) {
        gsap.to(content, { x: dx * 14, y: dy * 10, duration: .6, ease: 'power2.out' });
        gsap.to('.hero-media', { x: dx * -10, y: dy * -6, duration: .8, ease: 'power2.out' });
      }
    });
  }

  $('#scroll-cue')?.addEventListener('click', () => {
    $('#journey')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  // hero title split-in on load
  if (window.gsap) {
    gsap.from('.hero-title .line span', { yPercent: 110, duration: 1, ease: 'power3.out', stagger: .12, delay: .1 });
    gsap.from('.hero-kicker, .hero-sub, .hero-actions, .hero-foot', { y: 20, opacity: 0, duration: .9, ease: 'power2.out', stagger: .08, delay: .5 });
  }
}

/* ============================================================
   7. SCROLL REVEALS (GSAP ScrollTrigger, IO fallback)
   ============================================================ */
function initReveals() {
  const els = $$('.reveal, .reveal-scale');
  if (window.gsap && window.ScrollTrigger) {
    els.forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: () => el.classList.add('is-in'),
        once: true
      });
    });
  } else if (window.IntersectionObserver) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: .15 });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(el => el.classList.add('is-in'));
  }

  // stagger children inside grids
  ['#vision-grid', '#y2047-grid', '.people-grid', '.story-grid'].forEach(sel => {
    $$(sel + ' > *').forEach((child, i) => { child.style.setProperty('--d', `${i * 90}ms`); });
  });
}

/* ============================================================
   8. STORY CARDS -> seek hero video moment
   ============================================================ */
function initStoryCards() {
  const cards = $$('.story-card');
  const video = $('#hero-video');
  cards.forEach(card => {
    const activate = () => {
      cards.forEach(c => c.classList.remove('is-active'));
      card.classList.add('is-active');
      const t = Number(card.dataset.t || 0);
      if (video && video.duration && !isNaN(video.duration)) {
        try { video.currentTime = Math.min(t, video.duration - 0.2); } catch (e) {}
      }
    };
    card.addEventListener('mouseenter', activate);
    card.addEventListener('focus', activate);
    card.addEventListener('click', () => {
      activate();
      $('#hero')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });
}

/* ============================================================
   9. ANIMATED COUNTERS (stats + 2047 bars)
   ============================================================ */
function initCounters() {
  const counters = $$('.num[data-target]');
  const bars = $$('.bar i[data-w]');
  const fill = $('#y2047-fill');
  let played = false;

  function play() {
    if (played) return; played = true;
    counters.forEach(el => {
      const target = Number(el.dataset.target);
      const dur = prefersReducedMotion ? 0 : 1400;
      const startTime = performance.now();
      function step(now) {
        const p = dur === 0 ? 1 : Math.min(1, (now - startTime) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
    bars.forEach(b => { b.style.transition = 'width 1.4s cubic-bezier(.22,1,.36,1)'; b.style.width = b.dataset.w + '%'; });
    if (fill) { fill.style.transition = 'width 1.8s cubic-bezier(.22,1,.36,1)'; fill.style.width = '78%'; }
  }

  const target = document.querySelector('.y2047') || document.querySelector('.creator-stats');
  if (window.IntersectionObserver) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { play(); io.disconnect(); } });
    }, { threshold: .3 });
    if (target) io.observe(target);
    const creatorStats = $('.creator-stats');
    if (creatorStats) {
      const io2 = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { play(); io2.disconnect(); } });
      }, { threshold: .4 });
      io2.observe(creatorStats);
    }
  } else { play(); }
}

/* ============================================================
   10. BUILD INDIA — local template generator
   ============================================================ */
const VISION_TEMPLATES = [
  (n, dream, skill, contrib) => `A ${contrib.toLowerCase()}-first India, built by people who dare to ${dream.toLowerCase()}.`,
  (n, dream, skill, contrib) => `${n} is turning ${skill.toLowerCase()} into ${contrib.toLowerCase()} that reaches every corner of India.`,
  (n, dream, skill, contrib) => `A smarter India, powered by ${skill.toLowerCase()}, creativity and young innovators like ${n}.`,
  (n, dream, skill, contrib) => `Where ${skill.toLowerCase()} meets purpose — ${n}'s vision is an India that ${dream.toLowerCase()}.`,
  (n, dream, skill, contrib) => `${n} believes ${contrib.toLowerCase()} is how India's future gets built — one idea at a time.`
];

// Structured so a real model call can replace this later.
// See README "Connecting a real AI API later" for how to swap this
// for a fetch() to your own backend (never call Gemini/OpenRouter directly
// from the frontend — keep API keys server-side).
function generateVision(data) {
  const { name, dream, skill, contribution } = data;
  const template = VISION_TEMPLATES[Math.floor(Math.random() * VISION_TEMPLATES.length)];
  const headline = template(name, dream, skill, contribution);
  return {
    headline,
    tags: [skill, contribution]
  };
}

function initBuildIndia() {
  const form = $('#build-form');
  if (!form) return;
  const empty = $('#vco-empty');
  const content = $('#vco-content');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      name: $('#f-name').value.trim() || 'A Young Indian',
      dream: $('#f-dream').value.trim() || 'build something that matters',
      skill: $('#f-skill').value,
      contribution: $('#f-contribution').value
    };
    const result = generateVision(data);

    $('#vco-name').textContent = `${data.name.toUpperCase()}'S VISION FOR INDIA`;
    $('#vco-headline').textContent = `\u201C${result.headline}\u201D`;
    $('#vco-tags').innerHTML = result.tags.map(t => `<span>${t}</span>`).join('');

    empty.classList.add('hidden');
    content.classList.remove('hidden');
    if (window.gsap) gsap.from('#vco-content', { opacity: 0, y: 16, duration: .6, ease: 'power2.out' });

    form.dataset.name = data.name;
    form.dataset.headline = result.headline;
  });

  $('#btn-copy-card')?.addEventListener('click', async () => {
    const text = `🇮🇳 ${(form.dataset.name || 'MY').toUpperCase()}'S VISION FOR INDIA\n\n"${form.dataset.headline || ''}"\n\nIndia 2.0 — My India. My Pride. My Future.`;
    try { await navigator.clipboard.writeText(text); toast('Message copied ✨'); }
    catch { toast('Could not copy — try selecting the text manually.'); }
  });

  $('#btn-share-card')?.addEventListener('click', async () => {
    const text = `🇮🇳 ${(form.dataset.name || 'MY').toUpperCase()}'S VISION FOR INDIA\n\n"${form.dataset.headline || ''}"\n\nIndia 2.0 — My India. My Pride. My Future.`;
    if (navigator.share) {
      try { await navigator.share({ title: 'India 2.0', text }); } catch {}
    } else {
      try { await navigator.clipboard.writeText(text); toast('Sharing isn\u2019t supported here — message copied instead.'); }
      catch { toast('Copy this section manually to share it.'); }
    }
  });

  $('#btn-download-card')?.addEventListener('click', () => downloadVisionCard(form.dataset.name, form.dataset.headline));
}

function downloadVisionCard(name, headline) {
  if (!name) { toast('Generate a vision first ✨'); return; }
  const w = 1080, h = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#05060a');
  bg.addColorStop(1, '#0a0e1a');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  // tricolor streak
  const streak = ctx.createLinearGradient(0, 0, w, 260);
  streak.addColorStop(0, 'rgba(255,154,60,0.35)');
  streak.addColorStop(.5, 'rgba(238,241,246,0.18)');
  streak.addColorStop(1, 'rgba(47,191,111,0.35)');
  ctx.fillStyle = streak; ctx.fillRect(0, 0, w, 260);

  // chakra
  ctx.save();
  ctx.translate(w / 2, 360);
  ctx.strokeStyle = 'rgba(47,95,220,0.9)';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, 0, 90, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 88, Math.sin(a) * 88);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(47,95,220,0.9)';
  ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e9c26a';
  ctx.font = '600 28px sans-serif';
  ctx.fillText('INDIA 2.0', w / 2, 540);

  ctx.fillStyle = '#eef0f4';
  ctx.font = '700 44px sans-serif';
  wrapText(ctx, `${name.toUpperCase()}'S VISION FOR INDIA`, w / 2, 610, w - 140, 54);

  ctx.fillStyle = '#a7acba';
  ctx.font = '400 32px sans-serif';
  wrapText(ctx, `"${headline}"`, w / 2, 780, w - 200, 46);

  ctx.fillStyle = '#666c7d';
  ctx.font = '400 24px sans-serif';
  ctx.fillText('My India. My Pride. My Future.', w / 2, h - 90);
  ctx.fillText('#IndependenceDay2026', w / 2, h - 54);

  canvas.toBlob((blob) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `india-2.0-vision-${name.toLowerCase().replace(/\s+/g, '-')}.png`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '', lines = [];
  words.forEach(word => {
    const test = line + word + ' ';
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line); line = word + ' ';
    } else { line = test; }
  });
  lines.push(line);
  const offset = ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((l, i) => ctx.fillText(l.trim(), x, y - offset + i * lineHeight));
}

/* ============================================================
   11. INDEPENDENCE EXPERIENCE (fullscreen cinematic)
   ============================================================ */
function openExperience() {
  const overlay = $('#experience-overlay');
  const chakra = $('#exp-chakra');
  const wave = $('#exp-wave');
  const text1 = $('#exp-text-1');
  overlay.classList.add('is-open');
  document.body.style.overflow = 'hidden';

  if (!window.gsap || prefersReducedMotion) {
    text1.style.opacity = 1;
    setTimeout(() => { text1.textContent = "NOW IT'S OUR TURN TO BUILD IT."; }, 1600);
    setTimeout(() => { text1.textContent = 'JAI HIND \u{1F1EE}\u{1F1F3}'; }, 3200);
    return;
  }

  gsap.set([chakra, text1, wave], { opacity: 0 });
  gsap.set(chakra, { scale: .6, rotate: 0 });

  const spawnSparks = () => {
    for (let i = 0; i < 40; i++) {
      const s = document.createElement('div');
      s.className = 'exp-spark';
      const angle = Math.random() * Math.PI * 2;
      const dist = 200 + Math.random() * 400;
      s.style.background = ['#ff9a3c', '#eef1f6', '#2fbf6f', '#e9c26a'][i % 4];
      overlay.appendChild(s);
      gsap.to(s, {
        x: Math.cos(angle) * dist, y: Math.sin(angle) * dist,
        opacity: 0, duration: 1.4 + Math.random(), ease: 'power2.out',
        onComplete: () => s.remove()
      });
    }
  };

  const tl = gsap.timeline();
  tl.to(wave, { opacity: 1, duration: .4 })
    .to(wave, { opacity: 0, duration: .6 }, '+=.1')
    .to(chakra, { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' }, '-=.4')
    .to(chakra, { rotate: 90, duration: 6, ease: 'none' }, '<')
    .add(spawnSparks, '-=.6')
    .to(text1, { opacity: 1, duration: .8 }, '-=.4')
    .to(text1, { opacity: 0, duration: .6, delay: 1.4 })
    .add(() => { text1.textContent = "NOW IT'S OUR TURN TO BUILD IT."; })
    .to(text1, { opacity: 1, duration: .8 })
    .to(text1, { opacity: 0, duration: .6, delay: 1.4 })
    .add(() => { text1.textContent = 'JAI HIND \u{1F1EE}\u{1F1F3}'; spawnSparks(); })
    .to(text1, { opacity: 1, scale: 1.1, duration: .9, ease: 'back.out(1.6)' });
}

function closeExperience() {
  const overlay = $('#experience-overlay');
  overlay.classList.remove('is-open');
  document.body.style.overflow = '';
  setTimeout(() => { $('#exp-text-1').textContent = 'FREEDOM GAVE US A FUTURE.'; }, 500);
}

function initExperience() {
  $('#btn-unfold')?.addEventListener('click', openExperience);
  $('#exp-close')?.addEventListener('click', closeExperience);
  $('#experience-overlay')?.addEventListener('click', (e) => { if (e.target.id === 'experience-overlay') closeExperience(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeExperience(); });

  $('#btn-replay')?.addEventListener('click', () => {
    $('#hero')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    setTimeout(openExperience, prefersReducedMotion ? 0 : 700);
  });
}

/* ============================================================
   12. SOCIAL SHARE LINKS
   ============================================================ */
function initSocial() {
  const caption = "This Independence Day, I didn't just want to post a flag. I wanted to build something.\n\n🇮🇳 India 2.0 — My India. My Pride. My Future.";
  const url = CONFIG.social.siteUrl;

  const ig = $('#share-instagram');
  const li = $('#share-linkedin');
  const wa = $('#share-whatsapp');
  if (ig) ig.href = CONFIG.social.instagram;
  if (li) li.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  if (wa) wa.href = CONFIG.social.whatsapp + encodeURIComponent(caption + '\n' + url);

  $('#share-copy')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(url); toast('Link copied ✨'); }
    catch { toast('Could not copy the link.'); }
  });
}

/* ============================================================
   13. EASTER EGGS
   ============================================================ */
function initEasterEggs() {
  // 1) click the Build-India chakra icon 3 times
  const chakra = $('#vco-empty .vco-chakra');
  if (chakra) {
    let clicks = 0, timer = null;
    chakra.style.cursor = 'pointer';
    chakra.addEventListener('click', () => {
      clicks++;
      clearTimeout(timer);
      timer = setTimeout(() => { clicks = 0; }, 1200);
      if (clicks === 3) { toast('Vande Mataram \u{1F1EE}\u{1F1F3}'); clicks = 0; }
    });
  }

  // 2) type "BUILD" anywhere to reveal a secret animation
  let buffer = '';
  const secretLayer = $('#secret-layer');
  document.addEventListener('keydown', (e) => {
    if (e.key.length !== 1) return;
    buffer = (buffer + e.key).slice(-5).toUpperCase();
    if (buffer === 'BUILD') {
      revealSecret(secretLayer);
      buffer = '';
    }
  });
}

function revealSecret(layer) {
  if (!layer) return;
  layer.style.cssText = `
    position:fixed;inset:0;z-index:9990;display:flex;align-items:center;justify-content:center;
    background:radial-gradient(circle at 50% 50%, rgba(233,194,106,.16), #05060a 70%);
    font-family:'Space Grotesk',sans-serif;color:#e9c26a;font-size:clamp(1.4rem,5vw,3rem);
    text-align:center;padding:20px;opacity:0;pointer-events:none;transition:opacity .6s ease;`;
  layer.textContent = '\u2728 The future isn\u2019t coded by everyone. It\u2019s coded by those who START. \u2728';
  requestAnimationFrame(() => { layer.style.opacity = '1'; });
  setTimeout(() => { layer.style.opacity = '0'; }, 3200);
}

/* ============================================================
   14. LUCIDE ICONS
   ============================================================ */
function initIcons() {
  if (window.lucide) lucide.createIcons();
}

/* ============================================================
   15. INIT
   ============================================================ */
function boot() {
  $('#creator-name').textContent = CONFIG.creator.name;
  $('#creator-role').textContent = CONFIG.creator.role;
  $('#creator-bio').textContent = CONFIG.creator.bio;
  $('#footer-dev-name').textContent = CONFIG.creator.name;
  const monogram = $('#creator-monogram');
  if (monogram) monogram.textContent = (CONFIG.creator.name || 'S').trim().charAt(0).toUpperCase();

  if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  initIcons();
  initCursor();
  initParticles();
  initNavbar();
  initHero();
  initStoryCards();
  initReveals();
  initCounters();
  initBuildIndia();
  initExperience();
  initSocial();
  initEasterEggs();
  initSmoothScroll();
}

document.addEventListener('DOMContentLoaded', () => {
  boot();
  runLoader();
});
