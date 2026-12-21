(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);

  /* --- Ganesh shloka, word by word --- */
  const words = (el, text, start) => { text.split(' ').forEach((w, i) => { const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', start + i); s.textContent = w; el.append(s); }); return start + text.split(' ').length; };
  const n = words($('#om'), 'ॐ श्री गणेशाय नमः', 0);
  const lines = ['वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।', 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥'];
  let k = n + 1; const sh = $('#shloka');
  lines.forEach((l, i) => { const d = document.createElement('span'); d.style.display = 'block'; sh.append(d); k = words(d, l, k); });

  /* --- Enter-viewport animations --- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.35 });
  document.querySelectorAll('.card').forEach(c => io.observe(c));

  /* --- Scroll unrolls + rose petals --- */
  const btn = $('#scrollBtn'), petals = $('#petals');
  const rnd = (a, b) => a + Math.random() * (b - a);
  btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-expanded') === 'true') return;
    btn.setAttribute('aria-expanded', 'true');
    if (reduce) return;
    const cols = [['#e7a1b4', '#bd4767'], ['#dc7f98', '#a93658'], ['#f0b9c6', '#cc5c7b'], ['#c9506f', '#8f2a49']];
    const count = innerWidth < 600 ? 22 : 30;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('i'), c = cols[i % cols.length];
      p.style.cssText = `left:${rnd(2, 96)}%;--s:${rnd(3.2, 5.6).toFixed(2)}cqw;--c1:${c[0]};--c2:${c[1]};--t:${rnd(5, 8).toFixed(2)}s;--dl:${rnd(0, 2.4).toFixed(2)}s;--dx:${rnd(-14, 14).toFixed(1)}cqw;--r:${rnd(-420, 420) | 0}deg`;
      petals.append(p);
    }
    setTimeout(() => petals.replaceChildren(), 11500);
  });

  /* --- 25 Years of Memories gallery ---
     Put photos in assets/photos/ with these file names (or edit the list).
     A frame with no photo stays an empty frame. */
  const PHOTOS = [
    { src: 'assets/photos/IMG_20261220_183820.jpg', label: 'Forever grateful', alt: 'Deepak and Poonam standing together indoors', pos: 'center 12%' },
    { src: 'assets/photos/IMG-20261220-WA0013.jpg', label: 'Together always', alt: 'Deepak and Poonam smiling together outdoors', pos: 'center 45%' },
    { src: 'assets/photos/IMG-20261220-WA0024.jpg', label: 'Special moments', alt: 'Deepak and Poonam standing in front of a floral wall', pos: 'center 15%' },
    { src: 'assets/photos/IMG-20261220-WA0009.jpg', label: 'Celebration night', alt: 'Deepak and Poonam wearing flower garlands', pos: 'center 15%' }
  ];
  const cam = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/></svg>';
  const gal = $('#gal'), shown = [];
  PHOTOS.forEach(p => {
    const f = document.createElement('figure'); f.className = 'ph';
    f.innerHTML = `<div class="mat"><div class="slot">${cam}<span>Photo to be added</span></div></div><figcaption>${p.label}</figcaption>`;
    gal.append(f);
    const im = new Image(); im.alt = p.alt; im.decoding = 'async';
    if (p.pos) im.style.objectPosition = p.pos;
    im.onload = () => { $('.slot', f).replaceChildren(im); f.setAttribute('role', 'button'); f.tabIndex = 0; f.setAttribute('aria-label', 'Open photo: ' + p.label); shown.push(p); shown.sort((a, b) => PHOTOS.indexOf(a) - PHOTOS.indexOf(b)); f.onclick = () => open(p); f.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(p); } }; };
    im.src = p.src;
  });

  /* --- Full-screen viewer --- */
  const lb = $('#lb'), li = $('#lbImg'), cap = $('#lbCap'); let cur = 0, from;
  const show = i => { cur = (i + shown.length) % shown.length; li.src = shown[cur].src; li.alt = shown[cur].alt; cap.textContent = shown[cur].label; $('#lbP').hidden = $('#lbN').hidden = shown.length < 2; };
  function open(p) { from = document.activeElement; show(shown.indexOf(p)); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbX').focus(); }
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; from && from.focus && from.focus(); };
  $('#lbX').onclick = close; $('#lbP').onclick = () => show(cur - 1); $('#lbN').onclick = () => show(cur + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  lb.addEventListener('pointerdown', e => { lb._x = e.clientX; });
  lb.addEventListener('pointerup', e => { const dx = e.clientX - lb._x; if (Math.abs(dx) > 50 && shown.length > 1) show(cur + (dx < 0 ? 1 : -1)); });

  /* --- Background music (00:20–00:40 clip) --- */
  const music = $('#bgMusic'), mBtn = $('#musicBtn');
  if (music && mBtn) {
    let userPaused = false;
    music.volume = 1.0;
    const sync = () => {
      const playing = !music.paused;
      mBtn.setAttribute('aria-pressed', String(playing));
      mBtn.setAttribute('aria-label', playing ? 'Mute music' : 'Play music');
    };
    const unlockEvents = ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'];
    const removeUnlock = () => unlockEvents.forEach(ev => document.removeEventListener(ev, onUnlock, true));
    const tryPlay = () => {
      if (userPaused) return;
      const p = music.play();
      if (p && typeof p.then === 'function') {
        p.then(() => { sync(); removeUnlock(); }).catch(() => sync());
      } else {
        sync();
      }
    };
    const onUnlock = e => {
      if (e.target.closest && e.target.closest('#musicBtn')) return;
      tryPlay();
    };
    music.addEventListener('play', sync);
    music.addEventListener('pause', sync);
    mBtn.addEventListener('click', () => {
      if (music.paused) {
        userPaused = false;
        removeUnlock();
        const p = music.play();
        if (p && typeof p.then === 'function') p.then(sync).catch(sync);
      } else {
        userPaused = true;
        removeUnlock();
        music.pause();
      }
    });
    unlockEvents.forEach(ev => document.addEventListener(ev, onUnlock, true));
    tryPlay();
  }
})();
