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
  const theme = new URLSearchParams(location.search).get('case-theme') ?? (id === 'case-stat' ? 'window' : null);
  const sky = id === 'case-stat' && theme === 'sky';
  const creamStudy = id === 'case-stat' && ['lines', 'white', 'bluewash', 'navy', 'window'].includes(theme);
  const reader = creamStudy || sky || (id === 'case-stat' && theme === 'reader');
  const paper = reader || (id === 'case-stat' && theme === 'paper');
  let secs = paper ? c.sections.map(([title, content]) => [
    title,
function enableScreenZoom(body) {
  const dialog = document.createElement('dialog');
  dialog.className = 'cm-zoom';
  dialog.setAttribute('aria-label', 'Увеличенный экран');
  dialog.innerHTML = `
    <p class="cm-zoom__caption" aria-live="polite"></p>
    <button type="button" aria-label="Закрыть изображение">×</button>
    <div class="cm-zoom__viewport" tabindex="0" aria-label="Область изображения"><div class="cm-zoom__image"></div></div>
    <div class="cm-zoom__toolbar">
      <button type="button" data-step="-1" aria-label="Предыдущий экран">←</button>
      <button type="button" data-scale="-1" aria-label="Отдалить">−</button>
      <output aria-live="polite">100%</output>
      <button type="button" data-scale="1" aria-label="Приблизить">+</button>
      <button type="button" data-step="1" aria-label="Следующий экран">→</button>
    </div>`;
  body.append(dialog);
  dialog.querySelector('button').onclick = () => dialog.close();
  const viewport = dialog.querySelector('.cm-zoom__viewport');
  const frame = dialog.querySelector('.cm-zoom__image');
  const centerImage = () => viewport.scrollTo({
    left: (viewport.scrollWidth - viewport.clientWidth) / 2,
    top: (viewport.scrollHeight - viewport.clientHeight) / 2,
    behavior: 'instant',
  });
  const updateScale = () => {
    frame.style.setProperty('--zoom', scale);
    dialog.querySelector('output').textContent = `${scale * 100}%`;
    dialog.querySelector('[data-scale="-1"]').disabled = scale <= .75;
    dialog.querySelector('[data-scale="1"]').disabled = scale >= 3;
  };
  let figures, gallery, index, scale;
  const showFigure = () => {
    const figure = figures[index];
    const source = figure.querySelector('.cm__period-screen') || figure.querySelector('img');
    const content = source.cloneNode(true);
    frame.classList.toggle('cm__period--before', source.parentElement.classList.contains('cm__period--before'));
    frame.replaceChildren(content);
    dialog.querySelector('.cm-zoom__caption').textContent = figure.querySelector('figcaption').textContent;
    centerImage();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      frame.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
    }
  };
  const step = direction => {
    index = (index + direction + figures.length) % figures.length;
    gallery?.querySelector(`[data-gallery-step="${direction}"]`)?.click();
    showFigure();
  };
  for (const button of dialog.querySelectorAll('[data-step]')) {
    button.onclick = () => step(Number(button.dataset.step));
  }
  for (const button of dialog.querySelectorAll('[data-scale]')) {
    button.onclick = () => {
      scale += Number(button.dataset.scale) * .25;
      updateScale();
      centerImage();
    };
  }
  dialog.onkeydown = event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      dialog.close();
    }
    if (figures.length > 1 && ['ArrowLeft', 'ArrowRight'].includes(event.key) && event.target !== viewport) {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  };
  for (const title of body.querySelectorAll('.cm__frame-title, .cm__compare:not(.cm__compare--period) figcaption, .cm__compare-label')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cm__zoom-dot';
    button.setAttribute('aria-label', 'Увеличить изображение: ' + title.textContent);
    title.append(button);
    button.onclick = () => {
      gallery = title.closest('.cm__gallery');
      const track = gallery?.querySelector('.cm__gallery-track');
      figures = track ? [...track.children] : [...title.closest('.cm__compare').querySelectorAll('figure')];
      index = track && track.scrollWidth > track.clientWidth + 1
        ? figures.reduce((best, slide, i) => Math.abs(slide.offsetLeft - track.scrollLeft) < Math.abs(figures[best].offsetLeft - track.scrollLeft) ? i : best, 0)
        : figures.indexOf(gallery?.querySelector('[data-position="current"]') || title.closest('figure'));
      scale = 1;
      updateScale();
      for (const control of dialog.querySelectorAll('[data-step]')) control.hidden = figures.length < 2;
      showFigure();
      dialog.showModal();
      centerImage();
    };
    const preview = title.closest('.cm__gallery')?.querySelector('.cm__gallery-track') || title.closest('figure');
    preview.addEventListener('click', event => {
      if (event.target.closest('img:not(.cm__period-arrow)')) button.click();
    });
  }
}

    content.replace(statMobileComparison, paperComparison).replace(statPeriodComparison, paperPeriodComparison),
  ]) : c.sections;
  const meta = paper ? ['WEB', 'Mobile', 'Продуктовый дизайн'] : c.meta;
  const lead = `<p class="cm__lead">${c.lead}</p>`;
  const cover = `<img class="cm__img" src="${sky ? 'test/sky-case/imgImage.png' : c.img}" alt="">`;
  body.classList.toggle('cm--statistics', id === 'case-stat');
  modal.classList.toggle('case-modal--paper', paper);
  modal.classList.toggle('case-modal--reader', reader);
  body.innerHTML = `<nav class="cm__nav" aria-label="Разделы кейса">${[paper ? 'Обзор' : 'Начало', ...secs.map(s => s[0])].map((t, i) => `<a href="#" data-i="${i}" aria-label="${t.replace(/&nbsp;/g, ' ')}"><span>${t}</span></a>`).join('')}</nav>
  if (sky) {
    const image = name => `test/sky-case/${name}`;
    const before = statBefore.replace('assets/cases/statistics/blue-visits.webp', image('imgImage1.png'));
    const beforeFull = before.replaceAll('Было', 'Стало');
    secs = secs.map(([title, content]) => {
      const updated = content
        .replace('assets/cases/statistics/blue-overview.webp', image('imgImage2.png'))
        .replace('assets/cases/statistics/blue-mobile-before.webp', image('imgImage3.png'))
        .replace('assets/cases/statistics/blue-mobile-after.webp', image('imgImage4.png'))
        .replace('test/paper-case/period-before.png', image('img14051.png'))
        .replace('test/paper-case/period-after.png', image('imgImage104.png'))
        .replace('test/paper-case/period-arrow.svg', image('imgArrow.svg'))
        .replace('test/paper-case/period-arrow.svg', image('imgArrow1.svg'));
      return [title, content === statBefore ? before + beforeFull : updated];
    });
  }
    <section class="cm__sec" data-i="0"><h2 class="cm__h" id="modal-h">${c.h}</h2>
      <div class="cm__meta">${meta.map(m => `<span class="chip">${m}</span>`).join('')}</div>
      ${paper ? cover + lead : lead + cover}</section>
    ${secs.map((s, i) => `<section class="cm__sec" data-i="${i + 1}"><h3 class="cm__h3">${s[0]}</h3>${s[1].replace(/(<dt>.*?<\/dd>)/g, '<div>$1</div>')}</section>`).join('')}
    ${c.next ? `<footer class="cm__next"><a href="#${c.next.id}">Следующий кейс · ${c.next.title} →</a></footer>` : ''}`;
  modal.caseLayout?.abort();
  modal.classList.toggle('case-modal--sky', sky);
  if (creamStudy) modal.dataset.creamStudy = theme === 'window' ? 'navy' : theme;
  else delete modal.dataset.creamStudy;
  modal.classList.toggle('case-modal--windows', id === 'case-stat' && theme === 'window');
  modal.caseLayout = new AbortController();
  modal.hidden = false;
  body.querySelectorAll('.cm__gallery').forEach(gallery => {
    const track = gallery.querySelector('.cm__gallery-track');
    const slides = [...track.children];
    const caption = gallery.querySelector('.cm__gallery-caption');
  if (id === 'case-stat' && (paper || theme === 'light')) {
    const contextLink = body.querySelector('.cm__nav a[data-i="2"]');
    contextLink.setAttribute('aria-label', 'Контекст');
    contextLink.querySelector('span').textContent = 'Контекст';
    for (const [section, label] of [[7, 'Локальная библиотека'], [9, 'UX-тесты мобильной навигации']]) {
      const link = body.querySelector(`.cm__nav a[data-i="${section}"]`);
      link.setAttribute('aria-label', label);
      link.querySelector('span').textContent = label;
    }
    for (const gallery of body.querySelectorAll('.cm__gallery')) {
      const section = gallery.closest('.cm__sec');
      const parent = section.previousElementSibling;
      const title = document.createElement('h4');
      title.className = 'cm__frame-title';
      title.textContent = gallery.getAttribute('aria-label');
      gallery.prepend(title);
      parent.append(gallery);
      if (!section.querySelector('.cm__gallery')) {
        body.querySelector(`.cm__nav a[data-i="${section.dataset.i}"]`).remove();
        section.remove();
      }
    }
    modal.classList.add('case-modal--grouped');
  } else {
    modal.classList.remove('case-modal--grouped');
  }
  if (modal.classList.contains('case-modal--grouped')) {
    for (const arrow of body.querySelectorAll('[data-gallery-step]')) arrow.innerHTML = '<span aria-hidden="true">↑</span>';
  }
    if (paper) {
      const label = gallery.getAttribute('aria-label');
  if (theme === 'window' && id === 'case-stat') enableScreenZoom(body);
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
      const next = (from + direction + slides.length) % slides.length;
      if (next === from) return;
      if (event.isTrusted) document.dispatchEvent(new Event('portfolio:turn'));
      show(next, 'instant');
      if (!motion.matches) {
        track.getAnimations().forEach(animation => animation.cancel());
        track.animate([{ opacity: .55 }, { opacity: 1 }], {
          duration: 180,
          easing: 'ease-out',
        });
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
        caption.textContent = slides[current].querySelector("figcaption").textContent;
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
