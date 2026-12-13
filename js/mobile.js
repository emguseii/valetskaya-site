/* v6 · Mobile: глаза по скроллу в «Обо мне», колода с подсказкой-движением и самосбросом, файлы, модалка кейса */
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement, clamp = v => Math.max(0, Math.min(1, v));
  const toastEl = $('.toast'); let tt;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('on'), 2400); };

  const figmaIntro = $('.intro-figma-mobile');
  const introEyes = $('#eyes');
  const eyes = introEyes ? Eyes(introEyes, 'scroll') : null;
  if (figmaIntro) {
    if (eyes) window.playFigmaIntro(figmaIntro, eyes);
    const aboutEyes = $('#about-eyes');
    if (aboutEyes && !reduce) Eyes(aboutEyes, 'scroll', { scrollAnchor: aboutEyes.closest('.dc--me') });
  }

  const previewContacts = $('.contacts-preview');
  if (root.dataset.miniCases === 'white' || previewContacts) {
    const palette = { sky: ['#071f72', '#163d9c', '#4c79c2'], L: '#f8efe0', H: '#9aa3c2' };
    Sky([
      { sel: '#top', d: 0, pal: palette },
      { sel: '.case--notifications', d: .55, pal: palette },
      { sel: '#mini-cases', d: .08, pal: palette },
      { sel: '#about', d: .05, pal: palette },
      { sel: '.contacts-preview', d: .5, low: .75, pal: palette },
      { sel: '.contacts-preview-end .foot', d: .3, low: .75, pal: palette },
    ]);
  } else {
    Sky('#cases');
  }

  // Стопка: смахни верхнюю. Подсказка — первая карточка сама слегка смахивается.
  // В конце — карточка «Это всё» с конфетти и «Смотреть сначала»: карточки аккуратно поднимаются на место по очереди, снизу.
  const deck = $('#deck'), cards = $$('.dc', deck), endCard = $('.dc--end', deck); let touched = false;
  const lastCase = $('.cases > .case:last-child');
  const contactsHeading = previewContacts?.querySelector('h2');
  if (lastCase && contactsHeading) {
    // Measure the initial stack with both of its 12 px offsets, even after swiping.
    const stackPeek = 24;
    let shift = 0;
    const centerDeck = () => {
      const bounds = deck.getBoundingClientRect();
      const midpoint = (lastCase.getBoundingClientRect().bottom + contactsHeading.getBoundingClientRect().top) / 2;
      const restingCenter = (bounds.top + bounds.bottom + stackPeek) / 2 - shift;
      shift = midpoint - restingCenter;
      deck.style.top = `${shift}px`;
    };
    centerDeck();
    const layoutObserver = new ResizeObserver(centerDeck);
    [lastCase, deck, previewContacts].forEach(element => layoutObserver.observe(element));
  }
  const live = () => cards.filter(c => !c.classList.contains('out'));
  const layout = () => { const visible = live();
    visible.forEach((c, i) => { c.style.setProperty('--i', Math.min(i, 2)); c.style.zIndex = 100 - i; c.classList.toggle('deep', i > 2); });
    if (visible[0] === endCard) confetti(); };
  const confetti = () => { if (reduce) return; const cv = $('.confetti', endCard), r = cv.getBoundingClientRect(), dpr = devicePixelRatio || 1;
    cv.width = r.width * dpr; cv.height = r.height * dpr; const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
    const cols = ['#e4ff3a', '#ffffff', '#78b8ff', '#e4ff3a'], P = Array.from({ length: 90 }, () => ({ x: r.width / 2, y: r.height * .42, vx: (Math.random() - .5) * 9, vy: -Math.random() * 9 - 3, s: 4 + Math.random() * 5, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: cols[Math.random() * 4 | 0] }));
    const t0 = performance.now(); (function f(now) { const t = now - t0; ctx.clearRect(0, 0, r.width, r.height);
      P.forEach(p => { p.vy += .28; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.globalAlpha = Math.max(0, 1 - t / 1600); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); });
      if (t < 1600) requestAnimationFrame(f); else ctx.clearRect(0, 0, r.width, r.height); })(t0); };
  const restart = () => { const back = cards.filter(c => c !== endCard);
    back.forEach(c => { c.classList.add('rise'); c.classList.remove('out'); c.style.setProperty('--x', '0px'); c.style.setProperty('--rot', '0deg'); });
    deck.classList.add('restarting'); setTimeout(() => deck.classList.remove('restarting'), 900);
    layout(); void deck.offsetWidth;
    back.slice().reverse().forEach((c, k) => setTimeout(() => c.classList.remove('rise'), reduce ? 0 : 60 + k * 70)); };
  endCard.querySelector('.dc__again').addEventListener('click', restart);
  const advance = (card, direction, trusted) => {
    touched = true;
    card.style.setProperty('--x', `${direction * 130}vw`);
    card.style.setProperty('--rot', `${direction * 18}deg`);
    card.classList.add('out');
    layout();
    if (trusted) document.dispatchEvent(new Event('portfolio:turn'));
  };
  deck.addEventListener('keydown', e => {
    const card = live()[0];
    if (e.target !== deck || card === endCard || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    advance(card, e.key === 'ArrowLeft' ? -1 : 1, e.isTrusted);
  });
  cards.filter(c => c !== endCard).forEach(c => {
    let gesture;
    c.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0 || gesture || c !== live()[0]) return;
      touched = true;
      gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, horizontal: null };
      c.setPointerCapture(e.pointerId);
      c.classList.remove('hint');
      c.classList.add('drag');
    });
    c.addEventListener('pointermove', e => {
      if (gesture?.id !== e.pointerId) return;
      const dx = e.clientX - gesture.x;
      const dy = e.clientY - gesture.y;
      if (gesture.horizontal === null && Math.hypot(dx, dy) > 6) {
        gesture.horizontal = Math.abs(dx) >= Math.abs(dy);
      }
      if (gesture.horizontal) {
        c.style.setProperty('--x', `${dx}px`);
        c.style.setProperty('--rot', `${dx / 20}deg`);
      }
    });
    const finish = e => {
      if (gesture?.id !== e.pointerId) return;
      const dx = e.clientX - gesture.x;
      const dy = e.clientY - gesture.y;
      const tap = gesture.horizontal === null && Math.hypot(dx, dy) < 5;
      const swipe = (gesture.horizontal ?? Math.abs(dx) >= Math.abs(dy)) && Math.abs(dx) > 80;
      gesture = undefined;
      c.classList.remove('drag');
      if (e.type === 'pointerup' && (tap || swipe)) advance(c, dx < 0 ? -1 : 1, e.isTrusted);
      else {
        c.style.setProperty('--x', '0px');
        c.style.setProperty('--rot', '0deg');
      }
    };
    c.addEventListener('pointerup', finish);
    c.addEventListener('pointercancel', finish);
    c.addEventListener('lostpointercapture', finish);
  });
  layout();
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !touched && !reduce) { const top = cards[0]; setTimeout(() => { if (touched) return; top.classList.remove('hint'); void top.offsetWidth; top.classList.add('hint'); }, 400); } }), { threshold: .6 }).observe(deck);

  // Закрытые кейсы показывают статус в общем бабле.
  $$('[data-locked]').forEach(card => card.addEventListener('click', () => {
    toast(card.hasAttribute('data-nda') ? 'Покажу на созвоне без записи' : 'Кейс в работе');
  }));
  $$('[data-copy-btn]').forEach(b => b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.copyBtn); toast('Почта скопирована'); } catch { toast(b.dataset.copyBtn); } }));

  // Док прячется у контактов
  const dock = $('.dock'), contacts = $('#contacts');
  // Док: прячется при прокрутке вниз (Safari iOS 26 в этот момент сжимает свою плавающую строку и не перекрывает его),
  // возвращается при прокрутке вверх; у контактов прячется совсем
  let lastY = scrollY;
  addEventListener('scroll', () => { const y = scrollY, down = y > lastY + 4, up = y < lastY - 4;
    const atContacts = contacts.getBoundingClientRect().top < innerHeight * .55;
    document.body.classList.toggle('at-contacts', atContacts);
    if (atContacts || (down && y > 200)) dock.classList.add('hide'); else if (up || y < 200) dock.classList.remove('hide');
    if (Math.abs(y - lastY) > 4) lastY = y; }, { passive: true });

  // Кейс — модалкой снизу, со своим адресом
  const modal = $('#modal'), body = $('#modal-body');
  const route = () => { const id = location.hash.slice(1);
    if (CASES[id]) openCaseModal(modal, body, id); else if (!modal.hidden) { modal.hidden = true; root.style.overflow = ''; } };
  // Пришли по прямой ссылке на кейс — × не уводит с сайта «назад», а закрывает модалку на месте
  let inside = false;
  addEventListener('hashchange', () => { inside = true; route(); }); route();
  const close = event => { if (event.isTrusted) document.dispatchEvent(new Event('portfolio:turn')); if (inside && CASES[location.hash.slice(1)]) history.back(); else { history.replaceState(null, '', location.pathname + location.search); route(); } };
  body.addEventListener('click', event => {
    const link = event.target.closest('.cm__next a');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(history.state, '', link.hash);
    route();
  });
  $('.case-modal__x').addEventListener('click', close);
}
