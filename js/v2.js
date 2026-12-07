/* ТЕСТОВАЯ КОПИЯ · переключатель масштаба блоков (23.11): ?fit=now|A|B|C. Грузится после web.js и перекрывает его --s / --sb.
   hero — доля от прежнего масштаба первого экрана (меньше — больше неба вокруг); kb — масштаб кейсов и «Обо мне»
   от min(ширина/1440, высота/900), как у контактов. */
(() => {
  const root = document.documentElement;
  const P = {
    now: { name: 'Сейчас', hero: .70, kc: .67, ka: .75, kx: 1.10, air: 32, desc: 'Её примерка 24.11 (масштаб браузера 100 %): от прежних размеров первый экран 70 %, кейсы 67 %, «Обо мне» 75 %, контакты 110 %. Подгонка — по ширине окна.' },
    A: { name: 'A · По высоте окна', hero: 1, kb: .92, air: 0, desc: 'Кейсы и «Обо мне» масштабируются как контакты — по ширине и высоте окна. Первый экран как был.' },
    B: { name: 'B · Воздух', hero: .86, kb: .84, air: 36, desc: 'A + воздух: первый экран на 14 % меньше и с небом вокруг, колонка кейсов уже, промежутки между экранами 160, между карточками 32.' }
  };
  const BOX = { y: 56, w: 1320, h: 790 }, BAR = 30, PAD = 24;
  const q = new URLSearchParams(location.search);
  const folderlessIntro = root.classList.contains('case-folderless-preview');
  const centerIntro = (q.get('intro-align') === 'center' || folderlessIntro) && document.querySelector('.hero.intro-figma');
  if (centerIntro) centerIntro.classList.add('intro-spacing-preview');
  const largerIntro = centerIntro && (folderlessIntro || q.get('intro-size') === 'large');
  if (largerIntro) root.classList.add('unified-scale-preview');
  let mode = 'A'; // 24.11 её выбор: по умолчанию A
  // web.js считает --s/--sb в своём обработчике resize (он зарегистрирован раньше) — здесь перекрываем
  const over = () => { root.dataset.fit = mode; const p = P[mode];
    const W = innerWidth, H = innerHeight;
    const s0 = Math.min((W - 2 * PAD) / BOX.w, (H - BAR - 2 * PAD) / BOX.h, 1.4);
    const heroScale = largerIntro ? Math.min(s0 * p.hero * 1.12, (W - 2 * PAD) / 1160) : s0 * p.hero;
    const sectionScale = Math.min(W / 1440, H / 900, 1.25) * p.kb * (+root.dataset.kz || 1);
    const boost = q.get('web-scale') !== 'base' && largerIntro && mode !== 'now' && W >= 700
      ? Math.max(1, Math.min(1.06, (W - 2 * PAD) / (1160 * heroScale), W / (1440 * sectionScale)))
      : 1;
    const s = heroScale * boost;
    ['--sbc', '--sba'].forEach(v => root.style.removeProperty(v));
    if (mode === 'now') { const sbw = Math.min(W / 1440, 1.25) * .92;                       // как на сайте — по ширине окна
      root.style.setProperty('--sbc', (sbw * p.kc).toFixed(4)); root.style.setProperty('--sba', (sbw * p.ka).toFixed(4));
      const ck = parseFloat(getComputedStyle(root).getPropertyValue('--ck')) || 1; root.style.setProperty('--ck', Math.min(1.25, (ck * p.kx)).toFixed(3)); }
    const hh = BAR + 2 * PAD + 2 * p.air + BOX.h * (largerIntro ? s0 * p.hero * boost : s);
    root.style.setProperty('--s', s.toFixed(4));
    const cut = root.dataset.v === '2' ? 60 : 0; // №2 (её правка 322:7296, 25.11): верхний отступ над первым экраном подрезан — окно с глазами ~157 от меню, как на её макете
    const extraTop = folderlessIntro ? Math.min(32, H * .035) : 0;
    const previewTop = folderlessIntro && q.get('web-scale') !== 'base' ? Math.min(16, H * .02) : 0;
    const stageTop = centerIntro
      ? (BAR + hh - cut - (185 + 786.716) * s) / 2 + Math.min(32, H * .04) + extraTop + previewTop
      : BAR + PAD + p.air - BOX.y * s - cut;
    root.style.setProperty('--st', stageTop.toFixed(1) + 'px');
    const heroHeight = largerIntro ? Math.max(hh - cut, stageTop + 786.716 * s + PAD) : hh - cut;
    root.style.setProperty('--hh', heroHeight.toFixed(0) + 'px');
    if (mode !== 'now') root.style.setProperty('--sb', (sectionScale * boost).toFixed(4)); };
  addEventListener('resize', over); over();

  const pick = document.createElement('nav'); pick.className = 'fitpick'; pick.setAttribute('aria-label', 'Варианты масштаба (тест)');
  const x = document.createElement('button'); x.type = 'button'; x.className = 'fitpick__x'; x.textContent = '‹'; x.setAttribute('aria-label', 'Свернуть панель');
  x.addEventListener('click', () => { const m = pick.classList.toggle('min'); x.setAttribute('aria-label', m ? 'Развернуть панель' : 'Свернуть панель'); });
  const lab = document.createElement('span'); lab.textContent = 'ТЕСТ'; const desc = document.createElement('p');
  pick.append(x, lab);
  const set = m => { mode = m; pick.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === m))); desc.textContent = P[m].desc;
    if (!window.PROD) { const u = new URL(location); u.searchParams.set('fit', m); history.replaceState(null, '', u); } // 25.11 12:50: на проде адрес чистый (раньше дописывался ?fit=A)
    dispatchEvent(new Event('resize')); }; // web.js пересчитает своё, затем over() — своё; герой заново раздвинет узлы
  // 24.11: масштаб выбран — A (по высоте окна); варианты «Сейчас» и B убраны из панели
  // Закреплённые решения (развилки убраны): роль в заголовке окна, папки — стекло, футер без меню, кейсы Ш2, больше воздуха у «Обо мне», уголков на глазах нет
  Object.assign(root.dataset, { role: 'window', folder: 'glass', footnav: 'off', aboutair: 'air', cnr: 'off' });
  /* Панель: строки идут в порядке блоков страницы, название — всегда слева в своей колонке (её правило 24.11) */
  const rowEl = label => { const r = document.createElement('div'); r.className = 'fitrow'; const l = document.createElement('span'); l.className = 'fitrow__l'; l.textContent = label; r.appendChild(l); pick.appendChild(r); return r; };
  const row = (label, key, opts, def, reload) => { const r = rowEl(label); let cur = q.get(key) || (window.PROD_DEFAULTS || {})[key] || def; /* на проде — проверенные значения, тестовые новинки не попадают */ root.dataset[key] = cur;
    opts.forEach(([v, t]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.dataset[key] = v;
      const mark = () => r.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset[key] === cur)));
      b.addEventListener('click', () => { const u = new URL(location); u.searchParams.set(key, v);
        if (reload) { location.href = u; return; } cur = v; root.dataset[key] = v; history.replaceState(null, '', u); mark(); });
      r.appendChild(b); mark(); }); };
  // 24.11 вечером: вариант №1 зафиксирован, развилки убраны (её зачёркивания на скрине 21:57). Закреплено: масштаб 100 %, стиль «как было»,
  // острые углы, кейсы NEW (Figma 238:8845), кнопки контактов с подписью (234:8018)
  Object.assign(root.dataset, { corners: 'sharp', cases: 'n1', cxb: 'mono', bigf: 'plain', caseb: 'glass', abouth: 'over', aboutbg: 'none' });
  // Сравнение: вариант №1 (зафиксирован) / №2 (Figma 238:8845 + её комментарии 24.11 вечером). Читается при загрузке — кнопка перезагружает страницу
  row('Вариант', 'v', [['1', '№1'], ['2', '№2']], root.dataset.v || '1', true);
  // 25.11 тест плавности первого экрана (читается при загрузке — кнопка перезагружает): «без парения» — компромисс, конструкция неподвижна
  row('Первый экран · плавность', 'sm', [['now', 'как на проде'], ['lite', 'облегчённо'], ['still', 'без парения']], root.dataset.sm || 'lite', true);
  // Первый экран · облака (web.js читает при загрузке — кнопка перезагружает страницу)
  // 25.11 (её просьба: решения про плавность — тестом): что делает верёвка у раскрытой папки, что с фоном, ховер контактов
  row('Верёвка раскрытой папки', 'rh', [['calm', 'как остальные'], ['accent', 'ярче (белая)']], 'calm');
  root.dataset.rc = 'fade'; // её выбор 25.11: у раскрытой папки верёвка тает (вариант «г»)
  root.dataset.hf = 'blur'; // её выбор 25.11: при ховере папки остальное размыто
  row('Контакты · ховер', 'cxh', [['png', 'как было'], ['tile', 'подложка как у ↺ ↑']], 'tile');
  row('Первый экран · облака', 'sky1', [['.6', 'как сейчас'], ['.35', 'меньше'], ['.15', 'мало']], root.dataset.skyTop, true);
    if (!window.PROD) { pick.classList.add('min'); x.setAttribute('aria-label', 'Развернуть панель'); document.body.appendChild(pick); } set(mode); // 25.11: панель свёрнута — не мешает проверять

  // «Обо мне» стеклом (Figma 165:2635): форма букв — её вектор about-title.webp как маска, внутри — размытый и подсвеченный фон
  document.getElementById('pile').insertAdjacentHTML('afterbegin', '<div class="pile__glass" aria-hidden="true"><i class="bd"></i><i class="rim"></i></div>');
  // кромка букв: SVG-фильтр «форма минус сжатая форма» = светлый контур (filter нельзя вешать на родителя стекла — он отключает backdrop-filter)
  document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="glassRim" x="-5%" y="-5%" width="110%" height="110%"><feMorphology in="SourceAlpha" operator="erode" radius="1.6" result="e"/><feComposite in="SourceGraphic" in2="e" operator="out"/></filter></svg>');
  // «Навести порядок» — круглая кнопка с иконкой «вернуть» (её просьба 24.11); подпись остаётся для экранных читалок и во всплывающей подсказке
  { const t = document.querySelector('.pile__tidy'); if (t) { t.setAttribute('aria-label', 'Навести порядок'); t.title = 'Навести порядок';
    t.innerHTML = '<svg class="replay" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3C4.55217 3.00007 4.99992 3.44783 5 4V6.3457C5.89841 5.23377 7.05365 4.34399 8.37793 3.76172C10.2496 2.93879 12.3458 2.77755 14.3213 3.30469C16.2966 3.8319 18.0343 5.01616 19.2471 6.66211C20.4597 8.30812 21.0759 10.3185 20.9941 12.3613C20.9122 14.4043 20.1365 16.3586 18.7959 17.9023C17.4553 19.446 15.6294 20.488 13.6182 20.8555C11.6069 21.2229 9.53026 20.8938 7.73047 19.9238C5.93071 18.9537 4.51372 17.3996 3.71484 15.5176C3.49947 15.0093 3.73694 14.4218 4.24512 14.2061C4.75333 13.9905 5.34076 14.2283 5.55664 14.7363C6.17797 16.2 7.27912 17.4086 8.67871 18.1631C10.0786 18.9176 11.6944 19.1735 13.2588 18.8877C14.8231 18.6018 16.2435 17.7915 17.2861 16.5908C18.3287 15.3901 18.9314 13.8702 18.9951 12.2812C19.0587 10.6924 18.5798 9.12885 17.6367 7.84863C16.6934 6.56844 15.3421 5.64638 13.8057 5.23633C12.2692 4.82635 10.6384 4.95175 9.18262 5.5918C7.87668 6.166 6.78247 7.12531 6.03906 8.33398H9.33398C9.88606 8.33418 10.3339 8.78189 10.334 9.33398C10.3339 9.88609 9.88606 10.3338 9.33398 10.334H4C3.44776 10.334 3.00007 9.88621 3 9.33398V4C3.00008 3.44778 3.44776 3 4 3Z"/></svg>'; } } // Web / Round Button / Replay (Figma 238:8138)
  // Роль — в заголовке окна (её выбор 24.11)
  document.querySelector('.win__top span').textContent = 'Продуктовый дизайнер.app'; // её комментарий в Figma 24.11

  const src = [...document.querySelectorAll('.cx__btn')], mailBtn = src.find(b => b.dataset.copyBtn);
  const href = t => (src.find(b => b.textContent.includes(t)) || {}).href || '#';
  // Кнопки контактов по её компоненту Figma 234:8018 «Button / Contacts» (24.11 вечером): иконка 60 (её PNG, белый 30 %) + подпись моно-капсом
  document.querySelector('.cx__btns').insertAdjacentHTML('afterend', `<div class="cx__mono">
    <a class="cx__m" href="${href('Telegram')}" target="_blank" rel="noopener"><img src="assets/contacts/Telegram.png" alt="" width="60" height="60"><img class="cx__mh" src="assets/contacts/hover/Telegram.png" alt="" width="60" height="60"><span>Telegram</span></a>
    <a class="cx__m" href="${href('LinkedIn')}" target="_blank" rel="noopener"><img src="assets/contacts/Linkedin.png" alt="" width="60" height="60"><img class="cx__mh" src="assets/contacts/hover/Linkedin.png" alt="" width="60" height="60"><span>LinkedIn</span></a>
    <button class="cx__m" type="button" data-copy-proxy2 title="Скопировать почту"><img src="assets/contacts/Email.svg?v=3" alt="" width="60" height="60"><img class="cx__mh" src="assets/contacts/hover/Email.png" alt="" width="60" height="60"><span>Почта</span></button>
    <a class="cx__m" href="${href('Резюме')}" target="_blank" rel="noopener"><img src="assets/contacts/CV.png" alt="" width="60" height="60"><img class="cx__mh" src="assets/contacts/hover/CV.png" alt="" width="60" height="60"><span>Резюме</span></a></div>`);
  document.querySelector('[data-copy-proxy2]').addEventListener('click', () => mailBtn && mailBtn.click());

})();

/* Верёвки не просвечивают сквозь стекло окна и папок: SVG-маска с «дырами» по их рамкам, дыры двигаются вместе с папками */
(() => {
  const svg = document.querySelector('.lines'); if (!svg) return; const NS = 'http://www.w3.org/2000/svg';
  if (document.documentElement.dataset.v === '2' && (document.documentElement.dataset.sm || 'now') !== 'now') return; // 25.11: в №2 маски нет (тест плавности); «как на проде» — пока для сравнения
  const defs = document.createElementNS(NS, 'defs'), mask = document.createElementNS(NS, 'mask');
  mask.id = 'ropeHide'; mask.setAttribute('maskUnits', 'userSpaceOnUse'); ['x', 'y', 'width', 'height'].forEach((k, i) => mask.setAttribute(k, [-2000, -2000, 6000, 6000][i]));
  const all = document.createElementNS(NS, 'rect'); [['x', -2000], ['y', -2000], ['width', 6000], ['height', 6000], ['fill', '#fff']].forEach(([k, v]) => all.setAttribute(k, v)); mask.appendChild(all);
  const targets = [...document.querySelectorAll('.win, .h-fix .folder .ic')].map(el => { const r = document.createElementNS(NS, 'rect'); r.setAttribute('fill', '#000'); mask.appendChild(r);
    return { el, r, rad: el.classList.contains('win') ? 28 : 9 }; });
  defs.appendChild(mask); svg.prepend(defs);
  svg.querySelectorAll('path').forEach(p => p.setAttribute('mask', 'url(#ropeHide)'));
  const tick = () => { const sb = svg.getBoundingClientRect(), k = sb.width / 1440 || 1;
    targets.forEach(t => { const b = t.el.getBoundingClientRect(), on = !t.el.closest('.folder.on') && getComputedStyle(t.el).opacity > .98; // раскрытая папка — дыру убираем сразу, без промежуточных кадров (иначе верёвки мигали)
      t.r.setAttribute('x', ((b.left - sb.left) / k + 1).toFixed(1)); t.r.setAttribute('y', ((b.top - sb.top) / k + 1).toFixed(1));
      t.r.setAttribute('width', on ? Math.max(0, b.width / k - 2).toFixed(1) : 0); t.r.setAttribute('height', Math.max(0, b.height / k - 2).toFixed(1));
      t.r.setAttribute('rx', t.rad); });
    requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
})();

/* «Обо мне» без отвлечения (24.11): картинки контактов проявляются, только когда блок контактов поднялся почти до середины экрана */
(() => { const root = document.documentElement, cx = document.getElementById('contacts'); if (!cx) return;
  const st = t => t * t * (3 - 2 * t);
  const upd = () => { const r = cx.getBoundingClientRect(), e = (innerHeight - r.top) / innerHeight;
    root.style.setProperty('--cxv', st(Math.max(0, Math.min(1, (e - .45) / .4))).toFixed(3)); };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd(); })();





/* Кейсы NEW (Figma 238:8845, её компоненты Case / Big и Case / Small, 24.11 вечером). Всё выровнено по центральной оси:
   большие кейсы слева кончаются у центра, справа — начинаются от центра; мелкие — колонкой справа от центра */
(() => { const cs = document.querySelector('.cases'); if (!cs) return;
  const mediawallPreview = new URLSearchParams(location.search).get('web-cases') !== 'base';
  const big = (cls, href, ratio, img, h, m) => `<a class="nc__big ${cls}" href="${href}"><span class="nc__cv nc__cv--${ratio}"><img src="assets/cases/${img}" alt="" loading="lazy"></span><span class="nc__d"><b class="nc__h">${h}</b><span class="nc__m">${m}</span></span></a>`;
  const notifications = slot => big(slot, '#case-notifications', '3x2', 'carousel.webp', '<em>Уведомления</em><br>от&nbsp;сообществ ВКонтакте', casePeriods['case-notifications'] + ' · WEB, iOS и&nbsp;Android');
  const mediawall = slot => big(slot, '#case-mediawall', '3x2', 'mediawall/cover-figma-dec07.png', '<em>Медиастена</em><br>в&nbsp;профиле', casePeriods['case-mediawall'] + ' · Мобильное приложение');
  const small = (img, meta, h) => `<div class="nc__sm"><span class="nc__scv"><img src="assets/cases/${img}.webp" alt="" loading="lazy"><b class="nc__g">${meta}</b></span><b class="nc__sh">${h}</b></div>`;
  cs.insertAdjacentHTML('beforeend', `<div class="nc${mediawallPreview ? ' nc--mediawall' : ''}"${mediawallPreview ? ' data-case-sequence' : ''}>
    ${big('nc__big--1', '#case-stat', '1x1', 'stat.webp', '<em>Статистика ВКонтакте</em><br>для веба и приложения', casePeriods['case-stat'] + ' · WEB · Mobile')}
    ${mediawallPreview ? mediawall('nc__big--2') : notifications('nc__big--2')}
    ${big('nc__big--3', '#case-path', '5x4', 'onboarding.webp', '<em>+16%</em> оформленных<br>сообществ авторами', casePeriods['case-path'] + ' · WEB · Mobile')}
    ${mediawallPreview ? notifications('nc__big--4') : ''}
    ${mediawallPreview ? '' : '<span class="nc__more">(+3) ещё в работе</span>'}
    <div class="nc__small">
      ${small('subs', 'SPA · ' + caseYear('case-subs') + ' · в процессе', 'UX/UI<br>Улучшения<br>раздела<br>подписчиков')}
      ${small('ad', 'DS · ' + caseYear('case-ad'), 'маркетинговый<br>компонент<br>для быстрого<br>запуска кампаний')}
      <a class="nc__sm" href="#case-mediawall"><span class="nc__scv"><img src="assets/cases/mediawall/cover-figma-dec07.png" alt="" loading="lazy"><b class="nc__g">${caseYear('case-mediawall')}</b></span><b class="nc__sh">Медиастена<br>профиля</b></a>
    </div></div>`);
})();


/* ══ Вариант №2 (Figma 238:8845 + её комментарии 24.11 вечером) ══
   1) верёвки — белое стекло (градиент с бликами солнца вместо лайма);
   2) длинная верёвка: от окна с глазами вниз по центральной оси, мимо кейсов, до лаймовой карточки «что делала» в «Обо мне» —
      карточка на ней висит (её не таскают), остальные карточки таскаются;
   3) новая обложка онбординга; 4) текст и кнопки контактов ниже на 40 */
(() => { const root = document.documentElement; if (root.dataset.v !== '2') return;
  const NS = 'http://www.w3.org/2000/svg';
  // 1) градиент «стекло» для верёвок: полупрозрачный белый с двумя бликами (свет сверху слева, −45°, как в её эффекте Glass)
  const lines = document.querySelector('.lines');
  if (lines) { const d = lines.querySelector('defs') || lines.insertBefore(document.createElementNS(NS, 'defs'), lines.firstChild);
    d.insertAdjacentHTML('beforeend', '<linearGradient id="ropeGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".18" stop-color="#fff" stop-opacity=".35"/><stop offset=".42" stop-color="#e9f2ff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#cfe0ff" stop-opacity=".35"/><stop offset=".85" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient>'); }
  // 3) обложка онбординга
  const ob = document.querySelector('.nc__big--3 img'); if (ob) ob.src = 'assets/cases/onboarding-v4.webp';
  // обложка статистики (кейс стал 490) и мелкие кейсы по её новой вёрстке (Figma 230:4446, 24.11 22:37): метки слева от оси, порядок медиастена → DS → WIP
  const st = document.querySelector('.nc__big--1 img'); if (st) st.src = 'assets/cases/stat-v4.webp';
  // её новые обложки x5 (25.11), сжаты до 2x webp; фон 20 % уже внутри картинок
  const car = document.querySelector('.nc__big[href="#case-notifications"] img'); if (car) car.src = 'assets/case-placeholder.svg';
  // мелкие кейсы по её новой вёрстке (Figma 230:4427, 25.11): у каждого своя композиция, все привязаны к центральной оси;
  // лаймовые год и тип — слева от оси, название — от оси вправо; между блоками названий 154
  const sm = (mod, img, lime, h, coverFirst) => { const cv = `<span class="nc2s__cv"><img src="assets/cases/${img}.webp" alt="" loading="lazy"></span>`;
    const tx = `<b class="nc2s__lime">${lime}</b><b class="nc2s__t">${h}</b>`;
    return `<button type="button" class="nc2s nc2s--${mod}" data-locked>${coverFirst ? cv + '<span class="nc2s__tx">' + tx + '</span>' : '<span class="nc2s__tx">' + tx + '</span>' + cv}</button>`; };
  const more = document.querySelector('.nc__more'); if (more) more.textContent = 'кейсы поменьше';
  const nc = document.querySelector('.nc'); if (nc) nc.insertAdjacentHTML('beforeend',
    (nc.classList.contains('nc--mediawall') ? '' :
    '<a class="nc2s nc2s--mw" href="#case-mediawall"><span class="nc2s__tx"><b class="nc2s__lime">' + caseYear('case-mediawall').replace(/^(..)/, '$1<br>') + '</b><b class="nc2s__t">Медиастена<br>профиля</b></span><span class="nc2s__cv"><img src="assets/cases/mediawall/cover-figma-dec07.png" alt="" loading="lazy"></span></a>') +
    '<a class="nc2s nc2s--car" href="#case-car"><span class="nc2s__cv"><img src="assets/cases/carousel-v4.webp" alt="" loading="lazy"></span><span class="nc2s__tx"><b class="nc2s__lime">' + caseYear('case-car').replace(/^(..)/, '$1<br>') + '<br>AB</b><b class="nc2s__t">Карусель<br>«Авторы для вас»<br>в&nbsp;ленте</b></span></a>' +
    sm('ad', 'ad-v4', caseYear('case-ad').replace(/^(..)/, '$1<br>') + '<br><br><br>DS', 'компо-<br>нент<br>для<br>марке-<br>тинга', true) +
    sm('subs', 'subs-v4', caseYear('case-subs').replace(/^(..)/, '$1<br>') + '<br><br><br>WIP', 'дизайн<br>лифтинг<br>раздела<br>подпис-<br>чиков'));
  if (nc?.classList.contains('nc--mediawall')) {
    nc.querySelectorAll('.nc2s').forEach(card => {
      const tile = document.createElement('div');
      tile.className = card.className;
      tile.append(...card.childNodes);
      card.replaceWith(tile);
    });
    const previous = nc.querySelector('.nc__big--3');
    const last = nc.querySelector('.nc__big--4');
    const firstMini = nc.querySelector('.nc2s--ad');
    const alignMiniCases = () => {
      const gap = Math.max(0, last.offsetTop - previous.offsetTop - previous.offsetHeight);
      const currentOffset = parseFloat(nc.style.getPropertyValue('--mini-case-gap-extra')) || 498;
      const desiredTop = last.offsetTop + last.offsetHeight + gap;
      nc.style.setProperty('--mini-case-gap-extra', (currentOffset + desiredTop - firstMini.offsetTop) + 'px');
    };
    // Match the preceding gap as titles and covers settle.
    const caseSizeObserver = new ResizeObserver(alignMiniCases);
    caseSizeObserver.observe(previous);
    caseSizeObserver.observe(last);
    alignMiniCases();
  }
  // Первый блок по её компонентам (Figma 290:6454 Folders / Default, 25.11): кадр 1520 → наша сцена 1440 (сдвиг −40 по x, +14 по y,
  // чтобы окно встало на своё место). Папки — пустые стеклянные 120×95 с новыми подписями, бирки и верёвки — как во фрейме
  // лого — её компонент Web/Logo/Имя (Figma 41:91) векторами: рукописная фамилия с обводкой 1px цветом фона
  { const nm = document.querySelector('.name'); if (nm) nm.src = 'assets/hero-name-v8.svg?v=2'; }
  // ховер папки: один размытый слой между узлами и раскрытой папкой — дешевле, чем размывать каждый узел отдельно
  // раскрытая папка не вылезает за край окна (её правка 25.11): считаем, где она окажется, и сдвигаем внутрь с полями 16 (сверху — под меню)
  document.querySelectorAll('.folder').forEach(f => { const big = f.querySelector('.big'); if (!big) return;
    new MutationObserver(() => { if (!f.classList.contains('on')) { big.style.translate = ''; return; }
      const r = f.getBoundingClientRect(), k = r.width / f.offsetWidth || 1, L = big.classList.contains('big--left') ? -78 : -18, M = 28, TOP = 60;
      const l = r.left + L * k, t = r.top - 43 * k, w = 328 * k, h = 266 * k;
      let dx = 0, dy = 0; if (l < M) dx = M - l; else if (l + w > innerWidth - M) dx = innerWidth - M - (l + w);
      if (t < TOP) dy = TOP - t; else if (t + h > innerHeight - M) dy = innerHeight - M - (t + h);
      big.style.translate = (dx / k).toFixed(1) + 'px ' + (dy / k).toFixed(1) + 'px'; }).observe(f, { attributes: true, attributeFilter: ['class'] }); });
  // Активная линия затухает у контура. Маска не даёт линиям просвечивать через раскрытую папку.
  { const svgL = document.querySelector('.lines'); if (svgL) {
    svgL.insertAdjacentHTML('afterbegin', `<defs>
      <linearGradient id="ropeFade" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--lime)"/><stop offset="1" stop-color="var(--lime)" stop-opacity="0"/>
      </linearGradient>
      <mask id="ropeFolderCutout" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000">
        <rect x="-2000" y="-2000" width="6000" height="6000" fill="white"/>
        <path fill="black"/>
      </mask>
    </defs>`);
    svgL.setAttribute('mask', 'url(#ropeFolderCutout)');
    const gradient = svgL.querySelector('#ropeFade'), cutout = svgL.querySelector('#ropeFolderCutout path');
    const folders = document.querySelectorAll('.folder');
    const fade = 8;
    let frame = 0, lastFolder = null, lastKey = '', steadyFrames = 0;
    const update = () => {
      frame = 0;
      const folder = document.querySelector('.folder.on') || lastFolder;
      const panel = folder?.querySelector('.big');
      if (!panel || (!folder.classList.contains('on') && Number(getComputedStyle(panel).opacity) < .02)) {
        lastFolder = null;
        cutout.removeAttribute('d');
        return;
      }
      lastFolder = folder;
      const shape = panel.querySelector('.big__shape path'), shapeMatrix = shape.getScreenCTM();
      const sceneMatrix = svgL.getScreenCTM();
      if (!sceneMatrix || !shapeMatrix) return;
      const transform = sceneMatrix.inverse().multiply(shapeMatrix);
      const matrix = [transform.a, transform.b, transform.c, transform.d, transform.e, transform.f];
      const key = [folder.id, ...matrix.map(v => v.toFixed(4))].join(',');
      steadyFrames = key === lastKey ? steadyFrames + 1 : 0;
      if (key !== lastKey || !cutout.hasAttribute('d')) {
        cutout.setAttribute('d', shape.getAttribute('d'));
        cutout.setAttribute('transform', `matrix(${matrix.join(' ')})`);
        const rope = svgL.querySelector('path.on');
        if (rope) {
          const total = rope.getTotalLength(), ropeMatrix = rope.getScreenCTM(), inverse = shapeMatrix.inverse();
          const inside = at => {
            const p = rope.getPointAtLength(at);
            return shape.isPointInFill(new DOMPoint(p.x, p.y).matrixTransform(ropeMatrix).matrixTransform(inverse));
          };
          let low = Math.max(0, total - 12), high = total;
          for (let at = 0; at < total; at += 12) {
            if (inside(at)) { low = Math.max(0, at - 12); high = at; break; }
          }
          if (inside(high)) for (let i = 0; i < 8; i++) {
            const middle = (low + high) / 2;
            if (inside(middle)) high = middle; else low = middle;
          }
          const scale = Math.hypot(ropeMatrix.a, ropeMatrix.b) || 1;
          const start = rope.getPointAtLength(Math.max(0, high - fade / scale));
          const end = rope.getPointAtLength(high);
          for (const [name, value] of Object.entries({x1:start.x, y1:start.y, x2:end.x, y2:end.y})) gradient.setAttribute(name, value);
        }
        lastKey = key;
      }
      if (!folder.classList.contains('on') || steadyFrames < 10) frame = requestAnimationFrame(update);
    };
    const schedule = () => {
      lastKey = '';
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new MutationObserver(schedule);
    folders.forEach(folder => observer.observe(folder, {attributes:true, attributeFilter:['class']}));
    addEventListener('resize', schedule);
  } }
  { const F = (x, y) => [x - 40, y + 14];
    const pos = { f1: [142, 630, 0], f3: [1160, 256, 0], f2: [838, 702, 0], t1: [170, 267, -3], t3: [1162, 517, 3], t2: [518, 663, -3] };
    if (document.documentElement.dataset.heroPreview === 'folders') Object.assign(pos, {
      f1: [142, 620, 0], f2: [865, 748, 0], f3: [1190, 285, 0],
      t1: [150, 303, -3], t2: [480, 709, -3], t3: [1180, 540, 3],
    });
    for (const [id, [l, t, r]] of Object.entries(pos)) { const n = document.getElementById(id); if (!n) continue;
      n.style.left = l + 'px'; n.style.top = t + 'px'; if (id[0] === 't') n.style.setProperty('--r', r + 'deg'); else n.style.rotate = r + 'deg'; }
    const bh = (id, html) => { const b = document.querySelector('#' + id + ' .big__h'); if (b) b.innerHTML = html; };
    // картинка раскрытой папки — её экспорт из компонента (Figma 290:6321 и др.): 328×175 внизу папки
    for (const [id, img] of [['f1', 'folder-stat'], ['f2', 'folder-path'], ['f3', 'folder-car']]) { const pv = document.querySelector('#' + id + ' .big__pv');
      if (pv) pv.innerHTML = '<img class="big__full" src="assets/' + img + '.webp" alt="" loading="lazy">'; }
    bh('f1', '<em>Редизайн</em> раздела на&nbsp;web и&nbsp;mobile'); bh('f3', '<em>4 A/B‑теста</em> реком блока в&nbsp;ленте');
    // верёвки — её кривые из фрейма (одна чуть опущена, чтобы раскрытая «Статистика» не перекрывала верхнюю линию)
    const R = { t1: ['translate(40 -14)', 'M615 464C554 553 358 502 346 395 340 340 329 299 293 287'],
      t2: ['translate(656.6641 447)', 'M77.334 0C162.334 112.5-72.264 134.6 23.336 233'],
      f3: ['translate(828 285.6592)', 'M0 166.841C324 401.341 241.5-76.659 421.5 10.841'],
      f1: ['matrix(-.8776 .4793 .4793 .8776 714.6836 444.7695)', 'M0 11.087C54.239 106.231 113.553-16.745 183.595 1.974 253.328 20.611 260.181 96.308 337.237 98.663 371.947 99.723 434.631 80.882 436.04 21.916'],
      f2: ['matrix(.9382 -.3461 .3461 .9382 755.6328 450.6348)', 'M.39 0C91.848 149.379-95.727 194.15 74.773 314.15'],
      t3: ['translate(802.5 454)', 'M0 0C21 47.167 70.5 132.469 163 126 332 114.881 405-94 520.5 71.5'] };
    for (const [id, [tr, d]] of Object.entries(R)) { const p = document.querySelector('.lines path[data-to="' + id + '"]'); if (!p) continue;
      p.setAttribute('transform', 'translate(-40 14) ' + tr); p.setAttribute('d', d); }
    // 25.11 (её схема 326:7309): каждая верёвка начинается у глаз и растёт к своему узлу. Перестраиваем путь по точкам в координатах сцены
    // (начало — у окна, конец — у узла), без transform и без класса rev. У папок конец немного заходит за контур .ic__back
    const svgL = document.querySelector('.lines'), win = document.querySelector('.win');
    if (svgL && win) { const sr = svgL.getBoundingClientRect(), k = sr.width / 1440 || 1, wr = win.getBoundingClientRect(), S = svgL.getScreenCTM();
      const W = { x: (wr.left + wr.width / 2 - sr.left) / k, y: (wr.bottom - sr.top) / k };
      const curve = q => { let d = 'M' + q[0].x.toFixed(2) + ' ' + q[0].y.toFixed(2);
        for (let i = 0; i < q.length - 1; i++) { const a = q[i - 1] || q[i], b = q[i], c = q[i + 1], e = q[i + 2] || c;
          d += 'C' + (b.x + (c.x - a.x) / 6).toFixed(2) + ' ' + (b.y + (c.y - a.y) / 6).toFixed(2) + ' ' + (c.x - (e.x - b.x) / 6).toFixed(2) + ' ' + (c.y - (e.y - b.y) / 6).toFixed(2) + ' ' + c.x.toFixed(2) + ' ' + c.y.toFixed(2); }
        return d; };
      // Контрольные точки шести ниток с референса. Координаты привязаны к окну и к узлам.
      const referenceRopes = {
        t1: [[498, 212], [426, 279], [266, 229], [254, 133]],
        f1: [[569, 212], [560, 308], [469, 226], [416, 278], [360, 331], [402, 409], [306, 438], [270, 449], [235, 443], [217, 414]],
        t2: [[592, 212], [634, 288], [492, 322], [511, 387]],
        f2: [[617, 212], [714, 298], [605, 403], [760, 450]],
        t3: [[650, 212], [720, 350], [808, 348], [924, 279], [1005, 231], [1050, 173], [1122, 250]],
        f3: [[685, 212], [793, 283], [854, 283], [905, 204], [953, 130], [979, 9], [1064, 53]],
      };
      const preview = document.documentElement.dataset.heroPreview === 'folders';
      const toScene = S.inverse();
      svgL.querySelectorAll('path[data-to]').forEach(p => {
        if (preview) {
          const id = p.dataset.to;
          const points = referenceRopes[id];
          const target = document.getElementById(id);
          const folder = id.startsWith('f');
          const rect = target.querySelector(folder ? '.ic' : '.tag__c').getBoundingClientRect();
          const x = folder ? (id === 'f1' ? rect.right : rect.left)
            : rect.left + rect.width * (id === 't1' ? .77 : .5);
          const y = folder ? rect.top + rect.height * ({ f1: .56, f2: .2, f3: .44 }[id])
            : (id === 't1' ? rect.bottom : rect.top);
          const scale = wr.width / 552;
          const [lastX, lastY] = points.at(-1);
          const dx = x - (wr.left + (lastX - 331) * scale);
          const dy = y - (wr.bottom + (lastY - 212) * scale);
          const mapped = points.map(([px, py], index) => {
            const progress = index / (points.length - 1);
            const q = new DOMPoint(wr.left + (px - 331) * scale + dx * progress,
              wr.bottom + (py - 212) * scale + dy * progress).matrixTransform(toScene);
            return `${q.x.toFixed(2)} ${q.y.toFixed(2)}`;
          });
          let d = `M${mapped[0]}`;
          for (let i = 1; i < mapped.length; i += 3) d += `C${mapped.slice(i, i + 3).join(' ')}`;
          p.removeAttribute('transform');
          p.classList.remove('rev');
          p.setAttribute('d', d);
          return;
        }
        const m = p.transform.baseVal.consolidate()?.matrix || svgL.createSVGMatrix(), L = p.getTotalLength(), N = 72;
        let pts = []; for (let i = 0; i <= N; i++) { const q = p.getPointAtLength(L * i / N); pts.push(new DOMPoint(q.x, q.y).matrixTransform(m)); }
        if (Math.hypot(pts[0].x - W.x, pts[0].y - W.y) > Math.hypot(pts[N].x - W.x, pts[N].y - W.y)) pts.reverse();
        // начало — ровно на нижнем крае окна (маски больше нет: верёвка не заходит под стекло окна)
        { const WB = { l: (wr.left - sr.left) / k, r: (wr.right - sr.left) / k, t: (wr.top - sr.top) / k, b: (wr.bottom - sr.top) / k };
          const inW = q => q.x > WB.l && q.x < WB.r && q.y > WB.t && q.y < WB.b - .5; const o = pts.findIndex(q => !inW(q));
          if (o > 0) { let a = pts[o - 1], b = pts[o]; for (let i = 0; i < 12; i++) { const mid = new DOMPoint((a.x + b.x) / 2, (a.y + b.y) / 2); if (inW(mid)) a = mid; else b = mid; } pts = [b, ...pts.slice(o)]; } }
        const back = document.querySelector('#' + p.dataset.to + ' .ic__back path');
        if (back) { const bm = back.getScreenCTM().inverse(), bp = back.ownerSVGElement.createSVGPoint();
          const inside = q => { const s2 = new DOMPoint(q.x, q.y).matrixTransform(S).matrixTransform(bm); bp.x = s2.x; bp.y = s2.y; return back.isPointInFill(bp); };
          // продлеваем конец прямо к центру иконки и обрезаем по первой точке, которая попадает в форму папки (бисекция — до 0,1 px)
          const ic = document.querySelector('#' + p.dataset.to + ' .ic').getBoundingClientRect(), c = { x: (ic.left + ic.width / 2 - sr.left) / k, y: (ic.top + ic.height / 2 - sr.top) / k };
          const z = pts[pts.length - 1]; for (let i = 1; i <= 12; i++) pts.push(new DOMPoint(z.x + (c.x - z.x) * i / 12, z.y + (c.y - z.y) * i / 12));
          const hit = pts.findIndex((q, i) => i > 4 && inside(q));
          if (hit > 0) { let a = pts[hit - 1], b = pts[hit];
            for (let i = 0; i < 12; i++) { const mid = new DOMPoint((a.x + b.x) / 2, (a.y + b.y) / 2); if (inside(mid)) b = mid; else a = mid; }
            // Небольшой нахлёст соединяет круглый конец верёвки с контуром.
            const insidePoint = pts[hit];
            const outsidePoint = pts[hit - 1];
            const dx = insidePoint.x - outsidePoint.x;
            const dy = insidePoint.y - outsidePoint.y;
            const length = Math.hypot(dx, dy) || 1;
            const overlap = 1.2;
            pts = [...pts.slice(0, hit), new DOMPoint(b.x + dx * overlap / length, b.y + dy * overlap / length)];
          }
        }
        p.removeAttribute('transform'); p.classList.remove('rev'); p.setAttribute('d', curve(pts)); }); } }
  // 25.11: петля бирки входит в дырочку — часть верёвки поверх белой карточки видна (раньше белая на белом, казалось — зазор)
  document.querySelectorAll('.tag__loop').forEach(l => l.insertAdjacentHTML('beforeend', '<path class="tag__in" d="M112.4 0C112.2 4 113.6 9.6 115 15.5"/>'));
  // 25.11 (крит, её запись): у нижнего края экрана раскрытая папка сдвигается вверх и «убегала» из-под курсора → закрылась → открылась → дёрганье.
  // Теперь «зона» папки = маленькая папка с подписью ∪ раскрытая папка (+10 px). Пока курсор в этой зоне — папка открыта, вышел — закрывается
  { let px = -1, py = -1; const inR = (r, m) => px >= r.left - m && px <= r.right + m && py >= r.top - m && py <= r.bottom + m;
    window.folderHover = f => inR((f.querySelector('.ic') || f).getBoundingClientRect(), 0) || (f.classList.contains('on') && inR(f.querySelector('.big').getBoundingClientRect(), 0)); // 25.11 11:10: без полей — зона = маленькая папка ∪ раскрытая
    addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; const f = document.querySelector('.folder.on');
      if (f && e.pointerType === 'mouse' && !window.folderHover(f)) window.closeFolder?.(); }, { passive: true }); }
  // ↑ в футере — иконка arrow_up_outline_24 (Figma 270:5797) вместо символа
  const up = document.querySelector('.foot__up'); if (up) up.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.9999 3C12.2651 3.00006 12.5195 3.10549 12.707 3.29298L20.707 11.2932C21.0973 11.6837 21.0973 12.3168 20.707 12.7073C20.3165 13.0978 19.6834 13.0977 19.2929 12.7073L12.9999 6.41416V20.0005C12.9999 20.5527 12.5521 21.0004 11.9999 21.0005C11.4476 21.0005 10.9999 20.5528 10.9999 20.0005V6.41416L4.70696 12.7073C4.31647 13.0978 3.68343 13.0977 3.29289 12.7073C2.90237 12.3168 2.90237 11.6837 3.29289 11.2932L11.2929 3.29298L11.3661 3.22657C11.5441 3.0808 11.7679 3 11.9999 3Z"/></svg>';
  // 2) карточка, на которой висит верёвка: дырочка сверху, не таскается
  const card = document.querySelector('#pile .card--lime'); if (!card) return;
  card.insertAdjacentHTML('afterbegin', '<i class="card__hole" aria-hidden="true"></i>'); card.classList.add('card--hung');
  // её идея 25.11: карточку на верёвке тоже можно тащить — схватили, она перестаёт качаться и верёвка исчезает; ↺ возвращает всё
  // слои «Обо мне» (её правка 25.11): «курсы» (кремовая) над «образованием» (белая), игрушка над голубой «после работы»
  const pileItems = [...document.querySelectorAll('#pile .card, #pile .toy')];
  const aboutPreview = document.getElementById('pile').classList.contains('about-copy-preview');
  const pileLayers = aboutPreview ? [10, 11, 20, 19, 17, 18, 16] : [10, 11, 14, 13, 17, 18, 16];
  const zfix = () => {
    pileItems.forEach((el, i) => {
      if (pileLayers[i] != null) el.style.zIndex = pileLayers[i];
    });
  };
  zfix(); document.querySelector('.pile__tidy')?.addEventListener('click', () => setTimeout(zfix, 50));
  const introFolder = document.querySelector('.intro-figma .intro-folder');
  const free = on => { card.classList.toggle('free', on); if (!introFolder) svg.classList.toggle('off', on); if (!on) setTimeout(draw, 950); };
  if (!root.classList.contains('static-about')) {
    card.addEventListener('pointerdown', e => { if (e.button > 0) return; free(true); });
  }
  document.querySelector('.pile__tidy')?.addEventListener('click', () => free(false));
  const svg = document.createElementNS(NS, 'svg'); svg.classList.add('longrope'); svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = '<path class="longrope__p"/>';
  document.body.prepend(svg);
  const path = svg.querySelector('path');
  const animateLine = root.classList.contains('case-folderless-preview')
    && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (animateLine) {
    path.style.visibility = 'hidden';
    const showLine = () => {
      clearTimeout(lineFallback);
      path.style.visibility = '';
      draw();
      const start = path.getPointAtLength(0).y;
      const revealEnd = Math.max(start + 180, innerHeight + scrollY + 40);
      svg.animate([
        { clipPath: `inset(0 0 calc(100% - ${start}px) 0)` },
        { clipPath: `inset(0 0 calc(100% - ${revealEnd}px) 0)` }
      ], { duration: 380, easing: 'cubic-bezier(.3,.1,.25,1)' });
    };
    const lineFallback = setTimeout(() => { path.style.visibility = ''; }, 6000);
    document.addEventListener('portfolio:intro-line', showLine, { once: true });
  }
  const draw = () => {
    const cases = document.querySelector('.nc'), firstCase = cases?.querySelector('.nc__big--1');
    const hole = card.querySelector('.card__hole');
    if (!firstCase || !hole) return;
    svg.setAttribute('height', 0);
    svg.setAttribute('width', 0);
    const width = document.documentElement.clientWidth, height = document.documentElement.scrollHeight;
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const caseBounds = cases.getBoundingClientRect(), holeBounds = hole.getBoundingClientRect();
    const x = caseBounds.left + caseBounds.width / 2 + scrollX;
    const folder = introFolder?.getClientRects().length ? introFolder.getBoundingClientRect() : null;
    const startX = folder ? folder.left + folder.width / 2 + scrollX : x;
    const offer = root.classList.contains('case-folderless-preview')
      ? document.querySelector('.intro-figma .intro-offer')?.getBoundingClientRect()
      : null;
    const top = (folder?.bottom ?? (offer ? offer.bottom + 24 : firstCase.getBoundingClientRect().top)) + scrollY;
    const bottom = caseBounds.bottom + scrollY;
    const endX = holeBounds.left + holeBounds.width / 2 + scrollX;
    const endY = holeBounds.top + holeBounds.height / 2 + scrollY;
    const bend = Math.min(220, Math.max(0, (endY - bottom) / 2));
    path.setAttribute('d', `M${startX} ${top} L${x} ${bottom} C${x} ${bottom + bend} ${endX} ${endY - bend} ${endX} ${endY}`);
  };
  draw();
  let t; const later = () => { clearTimeout(t); t = setTimeout(draw, 80); };
  addEventListener('load', draw); addEventListener('resize', later); new ResizeObserver(later).observe(document.body);
  document.querySelectorAll('img').forEach(i => i.addEventListener('load', later, { once: true }));
  setTimeout(draw, 600); setTimeout(draw, 2000);
  // «Обо мне» по её логике (Figma 252:10056, 25.11): буквы лежат ПОД карточками, слегка видны и сильно размыты (Layer Blur 12).
  // Первое касание карточки — появляется кнопка ↺. Чем больше букв открыто, тем резче: 6 шагов 12 → 10 → … → 0.
  // Резкость 0 — когда открыто 57 % площади букв (её розовая область во фрейме 270:5706 = 57 % букв), сверху ложится доп. слой.
  // Открытость считается по самим буквам (маска about-title.webp), а не по прямоугольнику надписи; проверка — elementFromPoint,
  // поэтому учитываются наклоны карточек. Считается только при перетаскивании и не чаще кадра.
  const pile = document.getElementById('pile'), word = pile && pile.querySelector('.pile__glass'), tidy = document.querySelector('.pile__tidy');
  if (pile && word && !root.classList.contains('static-about')) { word.insertAdjacentHTML('beforeend', '<i class="hi"></i>');
    const N = .57, STEPS = 6, MAX = 12; let pts = [], f0 = null, q = 0;
    const mask = new Image(); mask.src = 'assets/about-title.webp';
    mask.onload = () => { const c = document.createElement('canvas'), W = 112, H = 28; c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(mask, 0, 0, W, H);
      const a = g.getImageData(0, 0, W, H).data; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (a[(y * W + x) * 4 + 3] > 120) pts.push([(x + .5) / W, (y + .5) / H]);
      if (pts.length > 220) { const k = pts.length / 220; pts = pts.filter((_, i) => i % Math.ceil(k) === 0); } }; // 25.11: до первого касания буквы всегда максимально размыты
    const vis = () => { const r = word.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight || !pts.length) return null; let free = 0, n = 0;
      for (const [u, v] of pts) { const x = r.left + u * r.width, y = r.top + v * r.height; if (y < 0 || y > innerHeight) continue; n++;
        const el = document.elementFromPoint(x, y); if (!el || !el.closest('#pile .card, #pile .toy')) free++; } return n ? free / n : null; };
    let touched = false;
    const reveal = () => { q = 0; if (!touched) return; const f = vis(); if (f === null) return; if (f0 === null) f0 = Math.min(f, .3);
      const t = Math.max(0, Math.min(1, (f - f0) / Math.max(.05, N - f0))), step = Math.round(t * STEPS);
      word.style.setProperty('--tb', (MAX * (1 - step / STEPS)).toFixed(0) + 'px'); word.classList.toggle('sharp', step === STEPS); word.dataset.step = step; };
    const tick = () => { if (!q) q = requestAnimationFrame(reveal); };
    // кнопка ↺: касание карточки = начало перемещения, кнопка появляется сразу и больше не прячется до нажатия на неё
    pile.addEventListener('pointerdown', e => { if (!e.target.closest('.card, .toy')) return; if (tidy) tidy.hidden = false; if (!touched) { touched = true; const f = vis(); if (f !== null) f0 = Math.min(f, .3); } }, true);
    pile.addEventListener('pointermove', e => { if (e.buttons) { if (tidy) tidy.hidden = false; tick(); } }); pile.addEventListener('pointerup', () => setTimeout(reveal, 300));
    tidy?.addEventListener('click', () => setTimeout(() => { reveal(); tidy.hidden = true; }, 950));
    word.style.setProperty('--tb', MAX + 'px'); word.dataset.step = 0; addEventListener('resize', tick); }
})();
// первый экран собран — показываем (до этого скрыт классом v2-boot из <head>, чтобы не мелькала старая разметка)
document.documentElement.classList.remove('v2-boot');

const desktopFooter = document.querySelector('.foot');
if (desktopFooter) new ResizeObserver(() => {
  document.documentElement.style.setProperty('--foot-h', desktopFooter.offsetHeight + 'px');
}).observe(desktopFooter);
