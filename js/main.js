/* crearte. — landing */
if (window.top !== window.self) { document.documentElement.style.display = 'none'; throw new Error('crearte: embebido'); }
document.body.classList.remove('no-js');

(function () {
  'use strict';
  /* ---------- config ---------- */
  var CONFIG = {
    whatsapp: '',            // número con código de país, ej. '5493442000000'. Vacío = los botones no redirigen todavía.
    msg: '¡Hola crearte! Vengo de la web y quiero hacer una consulta.'
  };
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

  document.querySelectorAll('[data-wa]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!CONFIG.whatsapp) return;
      var plan = b.getAttribute('data-plan');
      var text = plan ? '¡Hola crearte! Quiero el Pack ' + plan + '.' : CONFIG.msg;
      window.open('https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobile = window.innerWidth < 760 || window.innerHeight > window.innerWidth * 1.1;

  /* ---------- hero frames ---------- */
  var N = 120, set = mobile ? 'm' : 'd', frames = new Array(N), loaded = 0;
  var cv = document.getElementById('heroCv'), cx = cv.getContext('2d');
  var FOCUS = mobile ? { x: 0.447, y: 0.44 } : { x: 0.477, y: 0.44 }; // centro del pato en el último cuadro
  var cur = -1, want = 0;
  function src(i) { return 'img/hero/' + set + '/f' + String(i + 1).padStart(3, '0') + '.webp'; }
  function sizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(cv.clientHeight * dpr);
    cur = -1; draw(want);
  }
  var fit = { s: 1, ox: 0, oy: 0, iw: 1280, ih: 720 };
  function draw(i) {
    i = Math.max(0, Math.min(N - 1, Math.round(i)));
    var im = frames[i];
    if (!im || !im.complete || !im.naturalWidth) { // nearest loaded frame
      for (var d = 1; d < N; d++) {
        var a = frames[i - d], b = frames[i + d];
        if (a && a.naturalWidth) { im = a; break; }
        if (b && b.naturalWidth) { im = b; break; }
      }
      if (!im || !im.naturalWidth) return;
    }
    if (im === cur) return; cur = im;
    var W = cv.width, H = cv.height, iw = im.naturalWidth, ih = im.naturalHeight;
    var s = Math.max(W / iw, H / ih);
    var dw = iw * s, dh = ih * s;
    // keep the duck near the centre when cropping
    var ox = Math.min(0, Math.max(W - dw, W / 2 - FOCUS.x * dw));
    var oy = Math.min(0, Math.max(H - dh, H / 2 - FOCUS.y * dh));
    fit = { s: s, ox: ox, oy: oy, iw: iw, ih: ih };
    cx.drawImage(im, ox, oy, dw, dh);
  }
  function duckScreen() { // focus point in CSS px of the canvas
    var dpr = cv.width / cv.clientWidth;
    return { x: (fit.ox + FOCUS.x * fit.iw * fit.s) / dpr, y: (fit.oy + FOCUS.y * fit.ih * fit.s) / dpr };
  }

  var ldBar = document.getElementById('ldBar'), ldDuck = document.getElementById('ldDuck'), ldPct = document.getElementById('ldPct');
  var loader = document.getElementById('loader'), started = false, NEED = 36;
  function progress() {
    var p = Math.min(1, loaded / NEED);
    ldBar.style.width = (p * 100) + '%'; ldDuck.style.left = (p * 100) + '%';
    ldPct.textContent = Math.round(p * 100) + '%';
    if (p >= 1 && !started) start();
  }
  function load(i) {
    var im = new Image(); im.decoding = 'async'; frames[i] = im;
    im.onload = im.onerror = function () { loaded++; if (i === 0 || Math.abs(i - want) < 2) { cur = -1; draw(want); } progress(); next(); };
    im.src = src(i);
  }
  // frames stream in order, six at a time: the opening ones arrive first and nothing competes with them
  var queued = 0;
  function next() { if (queued < N) load(queued++); }
  for (var k = 0; k < 6; k++) next();
  setTimeout(function () { if (!started) start(); }, 7000); // never hold the page hostage

  /* ---------- smooth scroll ---------- */
  gsap.registerPlugin(ScrollTrigger);
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var el = document.querySelector(id); if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el, { duration: 1.6 }); else el.scrollIntoView();
    });
  });

  function start() {
    started = true;
    sizeCanvas();
    gsap.to(loader, { autoAlpha: 0, duration: 0.7, ease: 'power2.inOut', delay: 0.15, onComplete: function () { loader.remove(); } });
    if (lenis) lenis.start();
    intro();
  }

  /* ---------- nav hide/show ---------- */
  var nav = document.getElementById('nav'), lastY = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (s) {
    var y = s.scroll(); if (Math.abs(y - lastY) < 6) return;
    nav.classList.toggle('hide', y > lastY && y > 200); lastY = y;
  } });

  /* ---------- cinema bars ---------- */
  var stage = document.getElementById('heroStage');
  function barH() { var vw = window.innerWidth, vh = window.innerHeight; return vw < 760 ? Math.round(vh * 0.06) : Math.max(0, Math.round((vh - vw / 2.39) / 2)); }
  var bar = { h: 0 };
  function setBar() { stage.style.setProperty('--bar', bar.h + 'px'); }

  /* ---------- intro on load: the curtain of the film opens ---------- */
  function intro() {
    var lines = gsap.utils.toArray('#heroH span'), words = gsap.utils.toArray('#heroH b');
    if (reduce) { bar.h = barH(); setBar(); return; }
    bar.h = window.innerHeight / 2; setBar();
    gsap.set(lines, { '--hl': 0 }); gsap.set(words, { '--ty': '110%' });
    gsap.set('.h-copy .eyebrow, .h-copy .cue', { opacity: 0, y: 16 });
    var tl = gsap.timeline({ delay: 0.2 });
    tl.to(bar, { h: barH, duration: 1.6, ease: 'expo.inOut', onUpdate: setBar }, 0)
      .fromTo(cv, { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'power3.out' }, 0)
      .to(lines, { '--hl': 1, stagger: 0.12, duration: 0.55, ease: 'power3.inOut' }, 1.0)
      .to(words, { '--ty': '0%', stagger: 0.12, duration: 0.7, ease: 'power3.out' }, 1.25)
      .to('.h-copy .eyebrow, .h-copy .cue', { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out' }, 1.5)
      .from('#nav > *', { y: -30, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity' }, 1.4);
  }

  window.addEventListener('resize', function () { sizeCanvas(); sizeRain(); if (!ScrollTrigger.isScrolling()) { bar.h = Math.min(bar.h, barH()); setBar(); } });

  /* ---------- rain in front of the lens: speed follows the scroll ---------- */
  var rain = document.getElementById('rain'), rx = rain.getContext('2d'), drops = [], rainOn = true, vel = 0;
  function sizeRain() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    rain.width = Math.round(rain.clientWidth * dpr); rain.height = Math.round(rain.clientHeight * dpr);
    var n = Math.round(rain.width * rain.height / 14000); drops = [];
    for (var i = 0; i < n; i++) drops.push({ x: Math.random() * rain.width, y: Math.random() * rain.height, z: 0.3 + Math.random() * 0.9 });
  }
  sizeRain();
  function tickRain() {
    if (!rainOn) return;
    var W = rain.width, H = rain.height, boost = 1 + Math.min(4, Math.abs(vel) / 900);
    rx.clearRect(0, 0, W, H);
    rx.strokeStyle = 'rgba(235,238,240,0.42)'; rx.lineCap = 'round';
    rx.beginPath();
    for (var i = 0; i < drops.length; i++) {
      var d = drops[i], len = (10 + 16 * d.z) * boost, sp = (7 + 12 * d.z) * boost;
      rx.lineWidth = d.z * 1.4;
      rx.moveTo(d.x, d.y); rx.lineTo(d.x - len * 0.12, d.y + len);
      d.y += sp; d.x -= sp * 0.12;
      if (d.y > H) { d.y = -20; d.x = Math.random() * W * 1.1; }
    }
    rx.stroke();
    vel *= 0.92;
  }
  if (!reduce) gsap.ticker.add(tickRain);

  if (reduce) { document.documentElement.classList.add('no-anim'); draw(0); buildTunnelStatic(); return; }

  /* ---------- HERO: the scroll is the camera; it ends inside the duck ---------- */
  var hudBar = document.getElementById('hudBar');
  var fr = { f: 0 };
  var htl = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom bottom', scrub: 0.7, invalidateOnRefresh: true,
    onUpdate: function (s) { vel = s.getVelocity(); hudBar.style.height = (s.progress * 100) + '%'; },
    onToggle: function (s) { rainOn = s.isActive; if (!rainOn) rx.clearRect(0, 0, rain.width, rain.height); } } });
  htl
    .to(gsap.utils.toArray('#heroH b'), { '--ty': '-110%', stagger: 0.02, duration: 0.07, ease: 'power2.in' }, 0.02)
    .to(gsap.utils.toArray('#heroH span'), { '--hl': 0, stagger: 0.02, duration: 0.06, ease: 'power2.in' }, 0.06)
    .to('.h-copy .eyebrow, .h-copy .cue', { opacity: 0, duration: 0.05 }, 0.02)
    .to(fr, { f: N - 1, ease: 'none', duration: 0.76, onUpdate: function () { want = fr.f; draw(want); } }, 0.02)
    .to(bar, { h: 0, duration: 0.08, ease: 'power2.in', onUpdate: setBar }, 0.72)
    .to('.hero-hud', { opacity: 0, duration: 0.04 }, 0.76)
    .fromTo(cv, { scale: 1 }, { scale: 16, ease: 'power3.in', duration: 0.2, immediateRender: false,
        onStart: function () { var p = duckScreen(); gsap.set(cv, { transformOrigin: p.x + 'px ' + p.y + 'px' }); } }, 0.78)
    .to('#heroY', { opacity: 1, duration: 0.03, ease: 'none' }, 0.97);
  ScrollTrigger.addEventListener('refresh', function () { var p = duckScreen(); gsap.set(cv, { transformOrigin: p.x + 'px ' + p.y + 'px' }); });

  /* ---------- MANIFIESTO: words light up ---------- */
  var mt = document.getElementById('maniTxt');
  mt.innerHTML = mt.textContent.trim().split(/\s+/).map(function (w) { return '<span class="wd">' + w + '</span>'; }).join(' ');
  var mtl = gsap.timeline({ scrollTrigger: { trigger: '.mani', start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
  mtl.to('#maniTxt .wd', { opacity: 1, stagger: 0.05, duration: 0.12, ease: 'none' }, 0)
     .from('#maniSub', { opacity: 0, y: 30, duration: 0.2 }, 0.62)
     .fromTo('#maniDuck', { x: function () { return -window.innerWidth; }, rotation: -8 }, { x: 0, rotation: 0, ease: 'power2.out', duration: 0.5 }, 0.35);

  /* ---------- TUNNEL: fly through the objectives ---------- */
  var ITEMS = [
    { t: 'Verse profesional', s: 'Una imagen cuidada en cada publicación, para que te elijan con confianza.' },
    { t: 'Ordenar tus redes', s: 'Un perfil claro, con un estilo propio y un calendario que se cumple.', y: 1 },
    { t: 'Posicionar tu marca', s: 'Que te reconozcan en la calle, en el feed y en los medios.' },
    { t: 'Generar confianza', s: 'Mostrar quién está detrás, cómo trabajás y lo que dicen tus clientes.' },
    { t: 'Más consultas', s: 'Contenido pensado para que te escriban y te compren.', y: 1 },
    { t: 'Difundir lo que hacés', s: 'Tus actividades, eventos y proyectos, contados como se merecen.' },
    { t: 'Crecer', s: 'Contenido constante y de calidad que acompaña tu crecimiento.', y: 1 }
  ];
  var world = document.getElementById('world'), panes = [], GAP = 1300;
  function buildTunnel() {
    var vw = window.innerWidth, mob = vw < 760;
    world.innerHTML = ''; panes = [];
    var side = 1;
    ITEMS.forEach(function (it, i) {
      var el = document.createElement('div');
      if (it.img) {
        el.className = 'pane ph' + (it.v ? ' v' : '');
        el.innerHTML = '<img src="' + it.img + '" alt="" loading="lazy" decoding="async">';
      } else {
        el.className = 'pane word' + (it.y ? ' y' : '');
        el.innerHTML = '<span>' + it.t + '</span><small>' + it.s + '</small>';
      }
      world.appendChild(el);
      var w = el.offsetWidth, h = el.offsetHeight;
      var x = -w / 2;
      var y = -h / 2;
      if (it.img) side = -side;
      var z = -(i * GAP + 500);
      panes.push({ el: el, x: x, y: y, z: z, word: !it.img });
      gsap.set(el, { x: x, y: y, z: z, opacity: 0 });
    });
  }
  buildTunnel();
  var tunN = document.getElementById('tunN'), words = panes.filter(function (p) { return p.word; });
  var cam = { z: 0 }, total = (ITEMS.length - 1) * GAP + 500;
  function renderTunnel() {
    gsap.set(world, { z: cam.z });
    var near = 0;
    panes.forEach(function (p) {
      var d = p.z + cam.z; // >0 means passed the camera
      var o;
      if (d > 320 || d < -1300) o = 0;
      else if (d > 0) o = 1 - d / 320;
      else if (d < -500) { o = (d + 1300) / 800; o = o * o; }
      else o = 1;
      p.el.style.opacity = o.toFixed(3);
      p.el.style.visibility = o < 0.01 ? 'hidden' : 'visible';
    });
    var best = 1e9; words.forEach(function (p, i) { var ad = Math.abs(p.z + cam.z); if (ad < best) { best = ad; near = i; } });
    tunN.textContent = String(near + 1).padStart(2, '0');
  }
  gsap.to(cam, { z: total, ease: 'none', onUpdate: renderTunnel,
    scrollTrigger: { trigger: '.tunnel', start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true } });
  renderTunnel();
  ScrollTrigger.addEventListener('refreshInit', function () { buildTunnel(); words = panes.filter(function (p) { return p.word; }); renderTunnel(); });
  gsap.from('.tun-head', { opacity: 0, y: 30, scrollTrigger: { trigger: '.tunnel', start: 'top 60%', end: 'top top', scrub: true } });

  /* ---------- EQUIPO: zoom into the letter ---------- */
  var mask = document.getElementById('eqMask'), eqL = gsap.utils.toArray('#eq-h span');
  function maskOrigin() {
    // layout position (ignores the letters' own animation transforms)
    var l = eqL[3], x = 0, y = 0, el = l;
    while (el && el !== mask) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
    var fs = parseFloat(getComputedStyle(l).fontSize);
    gsap.set(mask, { transformOrigin: (x + l.offsetWidth / 2) + 'px ' + (y + l.offsetHeight / 2 + fs * 0.06) + 'px' });
  }
  maskOrigin();
  if (document.fonts) document.fonts.ready.then(function () { maskOrigin(); ScrollTrigger.refresh(); });
  ScrollTrigger.addEventListener('refresh', maskOrigin);
  var etl = gsap.timeline({ scrollTrigger: { trigger: '#eqIntro', start: 'top top', end: 'bottom bottom', scrub: 0.8, invalidateOnRefresh: true } });
  etl.fromTo(eqL, { yPercent: 120, rotation: function (i) { return i % 2 ? 14 : -14; }, opacity: 0 }, { yPercent: 0, rotation: 0, opacity: 1, stagger: 0.025, duration: 0.2, ease: 'back.out(1.6)' }, 0)
     .fromTo('#eqScene', { scale: 1.35 }, { scale: 1, ease: 'none', duration: 1 }, 0)
     .fromTo('#eqSub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.1 }, 0.16)
     .to('#eqSub', { opacity: 0, y: -10, duration: 0.06 }, 0.34)
     .fromTo(mask, { scale: 1 }, { scale: 110, ease: 'power3.in', duration: 0.46 }, 0.34)
     .to('#eqFlash', { opacity: 0.9, duration: 0.03, ease: 'none' }, 0.78)
     .set(mask, { autoAlpha: 0 }, 0.81)
     .to('#eqFlash', { opacity: 0, duration: 0.12, ease: 'power2.out' }, 0.81)
     .fromTo('#eqCap', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.12 }, 0.86);
  gsap.set('#eqCap', { opacity: 0 });

  /* ---------- PEOPLE: photo becomes character ---------- */
  gsap.utils.toArray('.person').forEach(function (p) {
    var fr = p.querySelector('[data-frame]'), real = fr.querySelector('.real'), lbl = fr.querySelector('[data-lbl]'), btn = fr.querySelector('[data-swap]');
    var vid = fr.querySelector('video'), shown = false;
        function playV() {
      if (!vid) return;
      if (!vid.src && vid.dataset.src) { vid.src = vid.dataset.src; vid.addEventListener('error', function () { vid.removeAttribute('src'); vid = null; }, { once: true }); }
      if (vid) { var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); }
    }
    function setLbl2(photo) { lbl.textContent = photo ? 'Foto real' : 'Personaje crearte'; btn.textContent = photo ? 'Ver personaje' : 'Ver foto real'; shown = photo; }
    ScrollTrigger.create({ trigger: fr, start: 'top 85%', end: 'bottom 15%', onToggle: function (s) { if (s.isActive) playV(); else if (vid) vid.pause(); } });
    btn.addEventListener('click', function () {
      var photo = !shown;
      gsap.to(real, { clipPath: photo ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'power3.inOut' });
      setLbl2(photo);
    });
    gsap.from(p.querySelectorAll('.who h4 .ln>span'), { yPercent: 105, stagger: 0.08, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: p, start: 'top 70%' } });
    gsap.from(p.querySelectorAll('.who p, .who .chips li, .who .ig'), { y: 24, opacity: 0, stagger: 0.04, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 65%' } });
    gsap.fromTo(fr, { y: 60, rotation: p.id === 'pablo' ? 2 : -2 }, { y: -40, rotation: 0, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- MISIÓN / VISIÓN ---------- */
  document.querySelectorAll('[data-lines]').forEach(function (el) {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(function (w) { return '<span class="ln" style="display:inline-block"><span style="display:inline-block">' + w + '</span></span>'; }).join(' ');
    gsap.from(el.querySelectorAll('.ln>span'), { yPercent: 110, stagger: 0.025, duration: 0.9, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 78%' } });
  });

  /* ---------- PACKS: the deck stacks ---------- */
  var cards = gsap.utils.toArray('.card');
  if (window.innerWidth >= 860) {
    cards.forEach(function (c, i) {
      var next = cards[i + 1]; if (!next) return;
      gsap.to(c, { scale: 0.9, yPercent: -4, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true } });
    });
  }
  cards.forEach(function (c) {
    gsap.from(c.querySelectorAll('li'), { x: 30, opacity: 0, stagger: 0.05, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 70%' } });
    gsap.from(c.querySelector('h3'), { yPercent: 40, opacity: 0, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: c, start: 'top 75%' } });
  });
  gsap.from('.packs-head h2', { yPercent: 60, opacity: 0, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: '.packs', start: 'top 75%' } });

  /* ---------- ADICIONALES: belts ---------- */
  var EX = ['Videos para redes', 'Sesión de fotos', 'Historias, comentarios y mensajes', 'Mini entrevistas', 'Spot publicitario', 'Entrevistas en medios', 'Posicionamiento en medios', 'Capacitación a tu equipo', 'Cobertura de eventos', 'Publicidad para radio'];
  function belt(id, list) {
    var b = document.getElementById(id), one = list.map(function (t) { return '<span class="it"><img src="img/logo/crearte-personaje-amarillo.svg" alt="">' + t + '</span>'; }).join('');
    b.innerHTML = one + one;
  }
  belt('belt1', EX.slice(0, 5).concat(EX.slice(5, 7)));
  belt('belt2', EX.slice(5).concat(EX.slice(0, 3)));
  gsap.fromTo('#belt1', { xPercent: 0 }, { xPercent: -35, ease: 'none', scrollTrigger: { trigger: '.extra', start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
  gsap.fromTo('#belt2', { xPercent: -35 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.extra', start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
  gsap.from('.extra-head > *', { y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.extra', start: 'top 75%' } });

  /* ---------- CIERRE: tu marca en movimiento ---------- */
  var ctl = gsap.timeline({ scrollTrigger: { trigger: '.close', start: 'top top', end: 'bottom bottom', scrub: 0.6 } });
  ctl.fromTo('#cl1', { xPercent: 5 }, { xPercent: -45, ease: 'none', duration: 1 }, 0)
     .fromTo('#cl2', { xPercent: -50 }, { xPercent: 0, ease: 'none', duration: 1 }, 0)
     .fromTo('#rider', { x: function () { return -window.innerWidth * 0.25; }, yPercent: -50 }, { x: function () { return window.innerWidth * 1.05; }, ease: 'none', duration: 1 }, 0)
     .to('#rider', { y: -40, rotation: -10, duration: 0.08, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 0.05)
     .from('.close .end > *', { y: 40, opacity: 0, stagger: 0.1, duration: 0.2 }, 0.35);

  /* the floating WhatsApp steps aside where the page has its own button */
  var fab = document.querySelector('.fab');
  ScrollTrigger.create({ trigger: '.close', start: 'top 60%', onEnter: function () { fab.classList.add('off'); }, onLeaveBack: function () { fab.classList.remove('off'); } });

  var heroEl = document.getElementById('hero');
  /* nav logo goes white over dark scenes */
  [['#hero', function () { return 'top top'; }, function () { return 'top+=' + Math.round((heroEl.offsetHeight - innerHeight) * 0.93) + ' top'; }], ['#eqIntro', function () { var el = document.getElementById('eqIntro'); return 'top+=' + Math.round((el.offsetHeight - innerHeight) * 0.79) + ' top'; }], ['.mv', 'bottom 40px'], ['footer', 'bottom top']].forEach(function (d) {
    ScrollTrigger.create({ trigger: d[0], start: d.length > 2 ? d[1] : 'top 40px', end: d.length > 2 ? d[2] : d[1], invalidateOnRefresh: true, onToggle: function (s) { nav.classList.toggle('dark', s.isActive); } });
    
  });

  /* over yellow scenes the nav logo goes solid black so the duck never disappears */
  [['#hero', function () { return 'top+=' + Math.round((heroEl.offsetHeight - innerHeight) * 0.93) + ' top'; }, '.mani', 'bottom 40px'], ['.close', 'top 40px', '.close', 'bottom 40px']].forEach(function (d) {
    ScrollTrigger.create({ trigger: d[0], start: d[1], endTrigger: d[2], end: d[3], invalidateOnRefresh: true, onToggle: function (s) { nav.classList.toggle('yel', s.isActive); } });
  });

  ScrollTrigger.addEventListener('refresh', function () { nav.classList.toggle('dark', ScrollTrigger.getAll().some(function (t) { return t.vars.onToggle && t.vars.onToggle.toString().indexOf("'dark'") > -1 && (t.isActive || (window.scrollY <= 1 && t.trigger && t.trigger.id === 'hero')); })); });

  function buildTunnelStatic() {}
})();
