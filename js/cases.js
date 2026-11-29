/* Кейсы для модалки (web и mobile). Тексты — из case-1-statistika-short и site-case-descriptions-v1.
   Модалка: полоса прогресса сверху, справа штрихи-навигация по разделам, скроллбара нет. */
const statFigure = (file, alt, caption) => `<figure class="cm__figure"><img src="assets/cases/statistics/${file}.webp" loading="lazy" alt="${alt}"><figcaption>${caption}</figcaption></figure>`;

const statGallery = (label, slides) => `<div class="cm__gallery" aria-label="${label}">
  <div class="cm__gallery-track" tabindex="0">
    ${slides.map(([file, caption]) => statFigure(file, caption, caption)).join('')}
  </div>
  <div class="cm__gallery-controls">
    <button type="button" data-gallery-step="-1" aria-label="Предыдущий экран">←</button>
    <span class="cm__gallery-caption" aria-live="polite"></span>
    <button type="button" data-gallery-step="1" aria-label="Следующий экран">→</button>
  </div>
</div>`;

const statBefore = statGallery('Было', [
  ['blue-geography', 'География аудитории'],
  ['blue-visits', 'Посещаемость и просмотры'],
  ['blue-taps', 'Переходы в разделы']
]);

const statAfter = statGallery('Стало', [
  ['blue-content', 'Контент · таблица публикаций'],
  ['blue-overview', 'Общее · ключевые показатели и динамика'],
  ['blue-audience', 'Аудитория · пол, возраст и источники переходов']
]);

const statMobileComparison = `<div class="cm__compare">
  ${statFigure('blue-mobile-before', 'Старая мобильная статистика с графиками охвата и подписчиков', 'До редизайна · старый прод')}
  ${statFigure('blue-mobile-after', 'Обзор статистики клипов в мобильном приложении', 'После редизайна · обзор по формату')}
</div>`;

const statPeriodComparison = `<div class="cm__compare">
  ${statFigure('blue-period-before', 'Выбор периода под графиком', 'До теста · выбор периода под графиком')}
  ${statFigure('blue-period-after', 'Календарь в верхней части экрана статистики', 'После теста · календарь наверху')}
</div>`;

window.CASES = {
  'case-stat': {
    h: 'Статистика ВКонтакте',
    meta: ['Веб', 'Мобильное приложение', 'Продуктовый дизайн'],
    lead: 'Пересобрала статистику сообществ ВКонтакте для веба и приложения. Восемь разрозненных кабинетов объединили в один раздел. Я спроектировала его структуру и навигацию и собрала библиотеку компонентов, которую затем использовали VK Видео и команда монетизации.',
    img: 'assets/cases/statistics/blue-cover.webp',
    next: { id: 'case-path', title: 'Путь нового автора' },
    sections: [
      ['Коротко', '<dl class="cm__dl"><dt>Задача</dt><dd>Собрать статистику в одном разделе, чтобы автор видел рост сообщества и мог оценить свой контент.</dd><dt>Ограничение</dt><dd>Каждая команда сохраняет свои метрики и развивает свою вкладку.</dd><dt>Моя роль</dt><dd>Структура и навигация, макеты 10 разделов для веба, дизайн приложения и библиотека компонентов.</dd><dt>Результат</dt><dd>Единый раздел вышел на вебе, затем в приложении.</dd></dl>'],
      ['Объединение в один раздел', '<p>Чтобы оценить разные форматы контента, автору приходилось открывать отдельные кабинеты. В них различались навигация, графики и названия метрик.</p>'],
      ['Было', statBefore],
      ['Редизайн веб-версии', '<p>Я спроектировала общую навигацию для статистики постов, видео, историй, клипов, товаров и VK Donut. Во вкладке «Общее» автор видит динамику показателей, в «Аудитории» — кто смотрит контент, а из таблицы публикаций может открыть данные отдельной записи.</p>'],
      ['Стало', statAfter],
      ['Статистика в приложении', '<p>До редизайна в приложении была сокращённая версия статистики. Для нового раздела я спроектировала навигацию между форматами и адаптировала графики и управление ими под небольшой экран.</p>' + statMobileComparison],
      ['Библиотека для других продуктов', '<p>Собрала графики, таблицы и шаблоны страниц на основе дизайн-системы ВКонтакте. Команды могли добавлять свои метрики, сохраняя общую логику раздела на вебе и в приложении. Позже компоненты использовали в кабинете автора VK Видео и на страницах монетизации.</p>'],
      ['Что получилось', '<dl class="cm__dl"><dt>Релиз</dt><dd>В декабре 2024 года вышел единый раздел на вебе. Затем запустили версию для приложения.</dd><dt>Доступ</dt><dd>Статистику открыли всем сообществам без порога по подписчикам.</dd><dt>Масштаб</dt><dd>Структуру раздела переиспользовали для статистики личных профилей.</dd><dt>Пресса</dt><dd><a href="https://vk.com/press/authors-data-new">Анонс ВКонтакте</a></dd></dl>'],
      ['Проверка мобильной навигации', '<p>В немодерируемом тесте с участием около 400 человек проверили, как авторы находят скрытые вкладки и выбирают период. После теста лента вкладок стала прокручиваться при нажатии, а календарь перенесли наверх.</p>' + statPeriodComparison],
      ['Что сделала бы иначе', '<p>С самого начала проверяла бы ключевые решения на обеих платформах и заранее договорилась бы о метриках после запуска.</p>']
    ]
  },
  'case-path': {
    h: 'Как помочь новому автору <em>не&nbsp;бросить сообщество</em>',
    meta: ['Мар — Июл 2025', 'WEB', 'Mobile'],
    lead: 'Новые авторы бросали создание сообщества на&nbsp;первом шаге, а&nbsp;созданное оставляли пустым, и&nbsp;в&nbsp;рекомендации оно не&nbsp;попадало. Я&nbsp;пересобрала путь: одна форма создания, оформление прямо в&nbsp;сообществе и&nbsp;блок, который даёт автору один шаг за&nbsp;раз.',
    img: 'assets/case2-cover.webp',
    sections: [
      ['Коротко', '<dl class="cm__dl"><dt>Задача</dt><dd>Упростить создание и&nbsp;довести автора до&nbsp;условий попадания в&nbsp;рекомендации.</dd><dt>Ограничение</dt><dd>В&nbsp;рекомендации попадают только оформленные и&nbsp;активные сообщества, а&nbsp;новый автор об&nbsp;этом не&nbsp;знал.</dd><dt>Моя роль</dt><dd>Дизайн всего трека на&nbsp;iOS, Android и&nbsp;вебе: точка входа, флоу создания, контекстный и&nbsp;блочный онбординг, страница загрузки обложки.</dd><dt>Результат</dt><dd>Онбординг на&nbsp;проде на&nbsp;всех платформах, механику перенесли на&nbsp;бизнес-сообщества и&nbsp;веб.</dd></dl>'],
      ['Что получилось', '<ul class="cm__ul"><li><b>до +16%</b> полностью оформленных сообществ</li><li><b>~+10%</b> авторов дошли до&nbsp;5 постов</li><li><b>+12–14%</b> сообществ готовы к&nbsp;рекомендациям</li></ul>']
    ]
  },
  'case-car': {
    h: 'Почему один дизайн <em>по&#8209;разному работает</em> на&nbsp;iOS и&nbsp;Android',
    meta: ['2025 — 2026', 'iOS', 'Android'],
    lead: 'Блок рекомендаций авторов в&nbsp;новой ленте ронял подписки. За&nbsp;четыре A/B&#8209;теста мы&nbsp;с&nbsp;продактом и&nbsp;аналитиком нашли вариант, который поднимает подписки на&nbsp;Android, и&nbsp;разобрались, почему iOS реагирует иначе.',
    img: 'assets/carousel-cover.webp',
    sections: [['Кейс в&nbsp;процессе', '<p>Полную версию расскажу на&nbsp;созвоне.</p>']]
  }
};

const paperComparison = `<div class="cm__compare">
  ${statFigure('blue-mobile-before', 'Старая мобильная статистика', 'Было')}
  ${statFigure('blue-mobile-after', 'Статистика клипов после редизайна', 'Стало')}
</div>`;

const paperPeriodComparison = `<div class="cm__compare cm__compare--period">
  ${[
    ['До теста', 'before', 'Выбор периода внизу экрана'],
    ['После теста', 'after', 'Календарь наверху'],
  ].map(([label, file, caption]) => `<figure class="cm__figure">
    <span class="cm__compare-label">${label}</span>
    <div class="cm__period cm__period--${file}">
      <div class="cm__period-screen"><img src="test/paper-case/period-${file}.png" alt="${caption}" loading="lazy"></div>
      <img class="cm__period-arrow" src="test/paper-case/period-arrow.svg" alt="" width="59" height="98" loading="lazy">
    </div>
    <figcaption>${caption}</figcaption>
  </figure>`).join('')}
</div>`;

window.openCaseModal = function (modal, body, id) {
  const c = CASES[id]; if (!c) return false;
  const theme = new URLSearchParams(location.search).get('case-theme');
  const reader = id === 'case-stat' && theme === 'reader';
  const paper = reader || (id === 'case-stat' && theme === 'paper');
  const secs = paper ? c.sections.map(([title, content]) => [
    title,
    content.replace(statMobileComparison, paperComparison).replace(statPeriodComparison, paperPeriodComparison),
  ]) : c.sections;
  const meta = paper ? ['WEB', 'Mobile', 'Продуктовый дизайн'] : c.meta;
  const lead = `<p class="cm__lead">${c.lead}</p>`;
  const cover = `<img class="cm__img" src="${c.img}" alt="">`;
  body.classList.toggle('cm--statistics', id === 'case-stat');
  modal.classList.toggle('case-modal--paper', paper);
  modal.classList.toggle('case-modal--reader', reader);
  body.innerHTML = `<nav class="cm__nav" aria-label="Разделы кейса">${[paper ? 'Обзор' : 'Начало', ...secs.map(s => s[0])].map((t, i) => `<a href="#" data-i="${i}" aria-label="${t.replace(/&nbsp;/g, ' ')}"><span>${t}</span></a>`).join('')}</nav>
    <section class="cm__sec" data-i="0"><h2 class="cm__h" id="modal-h">${c.h}</h2>
      <div class="cm__meta">${meta.map(m => `<span class="chip">${m}</span>`).join('')}</div>
      ${paper ? cover + lead : lead + cover}</section>
    ${secs.map((s, i) => `<section class="cm__sec" data-i="${i + 1}"><h3 class="cm__h3">${s[0]}</h3>${s[1].replace(/(<dt>.*?<\/dd>)/g, '<div>$1</div>')}</section>`).join('')}
    ${c.next ? `<footer class="cm__next"><a href="#${c.next.id}">Следующий кейс · ${c.next.title} →</a></footer>` : ''}`;
  modal.caseLayout?.abort();
  modal.caseLayout = new AbortController();
  modal.hidden = false;
  body.querySelectorAll('.cm__gallery').forEach(gallery => {
    const track = gallery.querySelector('.cm__gallery-track');
    const slides = [...track.children];
    const caption = gallery.querySelector('.cm__gallery-caption');
    if (paper) {
      const label = gallery.getAttribute('aria-label');
      for (const slide of slides) slide.insertAdjacentHTML('afterbegin', `<span class="cm__gallery-label">${label}</span>`);
    }
    const desktop = matchMedia('(min-width: 1000px)');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let current = 1, scrollTimer;

    slides.forEach(slide => {
      const image = slide.querySelector('img');
      slide.style.setProperty('--slide-image', `url("${image.src}")`);
    });
    const show = (index, behavior) => {
      current = Math.max(0, Math.min(slides.length - 1, index));
      slides.forEach((slide, i) => {
        slide.dataset.position = i === current ? 'current' :
          (i + 1) % slides.length === current ? 'previous' : 'next';
        if (desktop.matches && i !== current) slide.setAttribute('aria-hidden', 'true');
        else slide.removeAttribute('aria-hidden');
      });
      caption.textContent = slides[current].querySelector('figcaption').textContent;
      if (!desktop.matches) {
        const slide = slides[current];
        track.scrollTo({ left: slide.offsetLeft + (slide.offsetWidth - track.clientWidth) / 2, behavior });
      }
    };
    const nearestSlide = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      const distance = slide => Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
      return slides.reduce((best, slide, i) => distance(slide) < distance(slides[best]) ? i : best, 0);
    };
    const step = (direction, event) => {
      const from = desktop.matches ? current : nearestSlide();
      const next = desktop.matches ? (from + direction + slides.length) % slides.length
        : Math.max(0, Math.min(slides.length - 1, from + direction));
      if (next === from) return;
      if (event.isTrusted) document.dispatchEvent(new Event('portfolio:turn'));
      show(next, motion.matches ? 'instant' : 'smooth');
      if (paper && !reader && desktop.matches && !motion.matches && event.type === 'click') {
        for (const slide of slides) slide.getAnimations().forEach(animation => animation.cancel());
        slides[next].animate([
          { opacity: .72 },
          { opacity: 1 },
        ], { duration: 150, easing: 'ease-out' });
      }
    };
    gallery.querySelectorAll('[data-gallery-step]').forEach(button => {
      button.addEventListener('click', event => step(Number(button.dataset.galleryStep), event));
    });
    track.addEventListener('keydown', event => {
      if (!desktop.matches || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1, event);
    });
    track.addEventListener('scroll', () => {
      if (desktop.matches) return;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        if (modal.hidden || !gallery.isConnected || desktop.matches) return;
        const next = nearestSlide();
        if (next === current) return;
        current = next;
        if (navigator.userActivation?.hasBeenActive) document.dispatchEvent(new Event('portfolio:turn'));
      }, 160);
    }, { passive: true });
    // The visible layout switches between a stack and a scroll track at this breakpoint.
    const relayout = () => { if (gallery.isConnected) show(current, 'instant'); };
    desktop.addEventListener('change', relayout, { signal: modal.caseLayout.signal });
    show(current, 'instant');
  });
  document.documentElement.style.overflow = 'hidden';
  const scroller = modal.querySelector('.case-modal__in'); scroller.scrollTop = 0;
  scroller.focus({ preventScroll: true });
  const bar = modal.querySelector('.cm__progress i'), links = [...body.querySelectorAll('.cm__nav a')], sections = [...body.querySelectorAll('.cm__sec')];
  const sectionTop = section => section.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
  const upd = () => {
    const max = scroller.scrollHeight - scroller.clientHeight; bar.style.transform = `scaleX(${max > 0 ? Math.max(0, Math.min(1, scroller.scrollTop / max)) : 1})`;
    let cur = 0; sections.forEach((s, i) => { if (sectionTop(s) - scroller.clientHeight * .35 <= scroller.scrollTop) cur = i; });
    if (scroller.scrollTop >= max - 2) cur = sections.length - 1;
    links.forEach((a, i) => {
      const active = i === cur;
      a.classList.toggle('on', active);
      if (active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  };
  scroller.onscroll = upd; upd();
  links.forEach((a, i) => a.onclick = e => { e.preventDefault(); scroller.scrollTo({ top: sectionTop(sections[i]) - 24, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); });
  return true;
};
