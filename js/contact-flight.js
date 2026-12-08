window.ContactFlight = function (cx, cxFx, { compact = false } = {}) {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* 4–5 · Контакты «Полёт» (её выбор 23.11 из contacts-lab.html). Экран статичный, летят только картинки: поле карточек
     в перспективе, коридор по центру свободен, дальние тонут в «тумане». Пока блок въезжает — уже летим.
     Её правило: когда контакты встали на весь экран (это конец страницы), скролл ВНИЗ страницу не двигает — летим вперёд;
     скролл вверх — как обычно. Колесо/трекпад, свайп, стрелка вниз / PageDown / пробел.
     Картинки — пока заглушки из assets/ (заменить на её 8–12: плёнка, глина, концепты, плакаты, фотик). */
  if (cx && cxFx && !(compact && reduce)) {
    const order = [
      'contacts-photo', 'picture-2.png', 'web-obj-camera', 'bw-light.webp',
      'film-pigeons.webp', 'happy.png', 'in-car', 'web-obj-flower',
      'deck-photo', 'poster-lower.jpg', 'picture-1.png', 'cup.png',
      'film-face.webp', 'tree-0500.webp'
    ];
    const widths = { 'picture-2.png': 130, 'deck-photo': 210 };
    const items = order
      .map(name => ({
        url: name.includes('.') ? `assets/footer/${name}` : `assets/${name}.webp`,
        width: widths[name] ?? 230,
        photo: name === 'deck-photo',
        portrait: ['contacts-photo', 'happy.png', 'deck-photo', 'film-face.webp'].includes(name)
      }));
    const N = items.length, D = 2800;
    const cutouts = new Set(['contacts-photo', 'web-obj-camera', 'in-car', 'web-obj-flower', 'cup.png']);
    const cutoutSlots = order.flatMap((name, index) => cutouts.has(name) ? [index] : []);
    const portraitSlots = order.flatMap((name, index) => items[index].portrait ? [index] : []);
    const lanes = [410, -470, 240, -340, -590, 510, -225, 350, -420];
    const cards = Array.from({ length: N }, (_, i) => { const it = items[i % items.length], name = order[i % order.length], isAlarmLink = name === 'tree-0500.webp';
      const n = document.createElement(isAlarmLink ? 'a' : 'div');
      n.className = 'cx__it' + (it.photo ? ' is-photo' : '') + (name === 'film-face.webp' ? ' is-left-crop' : '') + (isAlarmLink ? ' is-alarm-link' : '');
      if (isAlarmLink) {
        n.href = 'https://emguseii.github.io/meadow-alarm/?v=47f0820';
        n.target = '_blank';
        n.rel = 'noopener';
        n.setAttribute('aria-label', 'Открыть прототип будильника');
        n.tabIndex = -1;
      }
      const im = new Image(); im.src = it.url; if (name === 'cup.png') im.style.transform = 'rotate(-12deg)'; im.style.transformOrigin = 'center'; im.alt = ''; im.decoding = 'async'; im.loading = 'lazy'; n.appendChild(im);
      if (isAlarmLink) {
        const play = document.createElement('span');
        play.className = 'cx__play';
        play.setAttribute('aria-hidden', 'true');
        play.innerHTML = '<svg viewBox="0 0 16 16" focusable="false"><path d="M4 2.8c0-.7.8-1.1 1.4-.7l8 5.2a.8.8 0 0 1 0 1.4l-8 5.2c-.6.4-1.4 0-1.4-.7V2.8Z"/></svg>';
        n.appendChild(play);
      }
      cxFx.appendChild(n);
      n.style.opacity = '0';
      let fogStart = -1450;
      if (it.portrait) {
        const portraitIndex = portraitSlots.indexOf(i);
        const previous = portraitSlots[(portraitIndex + portraitSlots.length - 1) % portraitSlots.length];
        const gap = (i - previous + N) % N || N;
        fogStart = -800 - gap * D / N;
      }

      const cutoutIndex = cutoutSlots.indexOf(i);
      if (cutoutIndex >= 0) {
        const earlier = cutoutSlots[(cutoutIndex + cutoutSlots.length - 2) % cutoutSlots.length];
        const gap = (i - earlier + N) % N;
        fogStart = Math.max(fogStart, 560 - gap * D / N);
      }
      return { n, index: i, cutoutIndex, fogStart, w: it.width, z0: -(i / N) * D, isAlarmLink };
    });
    // центр блока подстраивается под высоту окна: при невысоком окне заголовок и кнопки меньше, картинки тоже
    let ck = 1, launch = 0, climb = 0, clearUntil = 0; const cxFit = () => { const h = cx.offsetHeight; ck = compact ? Math.min(.55, cx.clientWidth / 1350) : Math.max(.6, Math.min(1.1, (h + 96) / 900));
      if (compact) {
        const top = cx.getBoundingClientRect().top;
        const headingTop = cx.querySelector('h2').getBoundingClientRect().top - top;
        launch = cx.parentElement.getBoundingClientRect().bottom - top;
        climb = Math.max(0, launch - headingTop + 24);
        const linksTop = cx.querySelector('.contacts-preview__links').getBoundingClientRect().top - top;
        clearUntil = Math.min(.95, (launch - linksTop) / Math.max(1, climb));
        cxFx.style.bottom = (h - launch) + 'px';
        cxFx.style.setProperty('--cy', launch + 'px');
        cxFx.style.perspectiveOrigin = `50% ${launch}px`;
      } else {
        root.style.setProperty('--ck', ck.toFixed(3));
        cxFx.style.perspectiveOrigin = `50% ${h * .5}px`;
        cxFx.style.setProperty('--cy', h * .5 + 'px');
      }
      cards.forEach(o => { o.n.style.width = Math.round(o.w * ck) + 'px'; }); };
    cxFit(); addEventListener('resize', cxFit);
    if (compact) new ResizeObserver(cxFit).observe(cx.parentElement);
    // скролл вниз в конце страницы → вперёд
    const atEnd = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    let pend = 0, ty = null;
    addEventListener('wheel', e => { if (e.deltaY > 0 && atEnd()) { e.preventDefault(); pend += e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY; } }, { passive: false });
    addEventListener('touchstart', e => { ty = e.touches.length === 1 ? e.touches[0].clientY : null; }, { passive: true });
    addEventListener('touchmove', e => { if (ty === null || e.touches.length !== 1) { ty = null; return; } const y = e.touches[0].clientY, d = ty - y; ty = y; if (d > 0 && atEnd()) { e.preventDefault(); pend += d * (compact ? 3.4 : 2); } }, { passive: false });
    addEventListener('keydown', e => { if (!atEnd() || e.target.closest('input,textarea') || !document.getElementById('modal').hidden) return;
      if (e.key === ' ' && e.target.closest('button, [role="button"]')) return;
      const k = { ArrowDown: 120, PageDown: 600, ' ': 600 }[e.key]; if (k && !e.shiftKey) { e.preventDefault(); pend += k; } });
    // кадр — только пока блок виден
    let drift = 0, extra = 0, last = 0, raf = 0;
    const frame = now => { const dt = Math.min(50, now - (last || now)); last = now; if (!reduce) drift += dt * .06;
      const u = pend * Math.min(1, (compact ? .032 : .012) * dt); pend -= u; extra += u * (compact ? 3.45 : 1.6);
      const r = cx.getBoundingClientRect(), enter = Math.max(0, Math.min(1, (innerHeight - r.top) / innerHeight)), cam = enter * (compact ? 1720 : 900) + drift + extra;
      cards.forEach(o => {
        const travel = o.z0 + cam;
        const lap = Math.floor(travel / D);
        const z = travel - lap * D - D + 560;
        if (lap !== o.lap) {
          const slot = o.index + (lap + 1) * 5;
          const angle = slot * 2.39996 + .4;
          const radius = 600 + (slot * .618034 - Math.floor(slot * .618034)) * 420;
          o.x = compact ? lanes[((slot % lanes.length) + lanes.length) % lanes.length] : Math.cos(angle) * radius;
          o.y = Math.sin(angle) * radius * .6;
          if (o.cutoutIndex >= 0) {
            const sequence = lap * cutoutSlots.length + o.cutoutIndex;
            const side = sequence % 2 === 0 ? 1 : -1;
            o.x = side * Math.max(Math.abs(o.x), compact ? 240 : 380);
          }
          o.lap = lap;
        }
        const fog = Math.min(1, Math.max(0, (z - o.fogStart) / 750)), near = z > 420 ? Math.max(0, 1 - (z - 420) / 140) : 1;
        if (compact) {
          const rise = Math.min(1, Math.max(0, (z + 1450) / 2010));
          const depth = -440 + rise * 760;
          const y = -climb * rise * (1 - depth / 800);
          const fade = Math.min(1, (1 - rise) / .40);
          const blur = Math.max(0, (rise - clearUntil) / (1 - clearUntil));
          o.n.style.transform = `translate3d(${o.x * ck}px,${y}px,${depth}px) scale(${.62 + rise * .9})`;
          const opacity = fog * fade * .88;
          o.n.style.opacity = opacity.toFixed(3);
          o.n.style.filter = `blur(${(blur * 9).toFixed(1)}px)`;
          if (o.isAlarmLink) {
            o.n.style.pointerEvents = opacity > .15 ? 'auto' : 'none';
            o.n.tabIndex = opacity > .15 ? 0 : -1;
          }
          return;
        }
        o.n.style.transform = `translate3d(${(o.x * ck).toFixed(1)}px,${(o.y * ck).toFixed(1)}px,${z.toFixed(1)}px)`;
        const opacity = fog * near;
        o.n.style.opacity = opacity.toFixed(3);
        if (o.isAlarmLink) {
          o.n.style.pointerEvents = opacity > .15 ? 'auto' : 'none';
          o.n.tabIndex = opacity > .15 ? 0 : -1;
        }
      });
      raf = requestAnimationFrame(frame); };
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !raf) { last = 0; raf = requestAnimationFrame(frame); }
      else if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; } }), { rootMargin: '200px' }).observe(cx);
  }
};
