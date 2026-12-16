const statisticsAsset = 'assets/cases/statistics/figma/';
const statisticsPrototype = 'https://valetskaya.ru/statistics/';

customElements.define('stat-prototype-device', class extends HTMLElement {
  connectedCallback() {
    this.resizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width <= 0 || height <= 0) return;
      const scale = width / 375;
      this.style.setProperty('--prototype-scale', scale);
      this.style.setProperty('--prototype-frame-height', `${height / scale}px`);
    });
    this.resizeObserver.observe(this);

    const scroller = this.closest('.case-modal__in');
    const iframe = this.querySelector('iframe');
    this.highlightEvents = new AbortController();
    const { signal } = this.highlightEvents;
    const visibilityThreshold = .7;
    let visible = false;
    let shown = false;
    let caseScrollRequested = false;

    const dismiss = () => {
      if (!this.hasAttribute('data-highlight')) return;
      this.removeAttribute('data-highlight');
    };
    const revealAfterScroll = () => {
      clearTimeout(this.highlightTimer);
      if (!visible || shown) return;
      this.highlightTimer = setTimeout(() => {
        shown = true;
        caseScrollRequested = false;
        this.setAttribute('data-highlight-entered', '');
        this.setAttribute('data-highlight', '');
      }, 160);
    };

    this.visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= visibilityThreshold;
      if (!visible) this.removeAttribute('data-highlight');
      revealAfterScroll();
    }, { root: scroller, threshold: visibilityThreshold });
    this.visibilityObserver.observe(this);
    scroller.addEventListener('scroll', () => {
      if (!shown) revealAfterScroll();
      else if (caseScrollRequested) dismiss();
    }, { passive: true, signal });

    for (const type of ['wheel', 'touchmove', 'pointerdown', 'keydown']) {
      scroller.addEventListener(type, () => { caseScrollRequested = true; }, { passive: true, signal });
    }

    // The embedded prototype has its own document and scroll containers.
    const watchPrototype = () => {
      const doc = iframe.contentDocument;
      if (!doc) return;
      const options = { capture: true, passive: true, signal };
      for (const type of ['wheel', 'touchmove']) doc.addEventListener(type, dismiss, options);
      let userInteracted = false;
      const markInteraction = () => { userInteracted = true; };
      doc.addEventListener('pointerdown', markInteraction, options);
      doc.addEventListener('keydown', markInteraction, options);
      doc.addEventListener('scroll', () => {
        if (userInteracted) dismiss();
      }, options);
    };
    iframe.addEventListener('load', watchPrototype, { signal });
    watchPrototype();
  }

  disconnectedCallback() {
    this.resizeObserver.disconnect();
    this.visibilityObserver.disconnect();
    this.highlightEvents.abort();
    clearTimeout(this.highlightTimer);
    this.removeAttribute('data-highlight-entered');
    this.removeAttribute('data-highlight');
  }
});

// Reserve space for illustrations with no fixed aspect ratio before the prototype.
const statisticsImageSizes = {
  'cover-window.webp': [4500, 2095],
  'content.webp': [2988, 3738],
  'details.webp': [2988, 3738],
  'cabinets-before.webp': [1266, 1500],
  'cabinets-after.webp': [1266, 1500],
  'calendar-before.webp': [1260, 1662],
  'calendar-after.webp': [1260, 1662],
  'components-dec10.webp': [4767, 3093],
  'card-types-formats.webp': [3792, 3972],
};

function statisticsImage(file, alt = '', eager = false) {
  const optimizedFile = file.replace(/\.png$/i, '.webp');
  const size = statisticsImageSizes[optimizedFile];
  const dimensions = size ? ` width="${size[0]}" height="${size[1]}"` : '';
  return `<img ${caseImageSource(`${statisticsAsset}${optimizedFile}`, eager)} alt="${alt}"${dimensions}>`;
}

function statisticsScreen(title, file, variant) {
  return caseMediaWindow(title, statisticsImage(file, title), variant);
}

function statisticsMobileFigure(title, content, variant) {
  return `<figure class="stat-window stat-window--${variant} stat-window--bare">
    <div class="stat-window__body">${content}</div>
    <figcaption>${title}</figcaption>
  </figure>`;
}

function statisticsMobileScreen(title, file, variant, alt = '') {
  return statisticsMobileFigure(title, statisticsImage(file, alt), variant);
}

const statisticsScreens = `<div class="stat-row stat-row--screens" aria-label="Три экрана мобильной статистики">
  ${[['Контент', 'screen-content-dec10.webp'], ['Статистика поста', 'screen-post-dec10.webp'], ['Список донов', 'screen-donations-dec10.webp']]
    .map(([title, file]) => statisticsMobileScreen(title, file, 'screen')).join('')}
</div>`;

const statisticsFirstClick = `<div class="stat-row stat-row--first-click" role="group" aria-label="Тепловые карты первых кликов">
  ${[
    ['Необрезанный таб', 'first-click-full-tab.webp'],
    ['Новички с&nbsp;НТ', 'first-click-new-users.webp'],
    ['Старый с&nbsp;ОТ', 'first-click-old-tab.webp'],
  ].map(([title, file]) => statisticsMobileScreen(title, file, 'first-click')).join('')}
</div>`;

const statisticsCase = {
  h: 'Статистика ВКонтакте',
  meta: ['WEB', 'Mobile'],
  cover: caseMediaWindow('', statisticsImage('cover-window.png', 'Коллаж статистики сообществ ВКонтакте на&nbsp;WEB и&nbsp;в&nbsp;приложении', true), 'cover'),
  sections: [
    ['Коротко', caseCards([
      ['Проблема', 'Авторам приходилось переключаться между восемью кабинетами, чтобы оценить результаты сообщества'],
      ['Моя роль', 'Спроектировала десять разделов для&nbsp;WEB и&nbsp;мобильную версию'],
      ['Результат', 'Единая статистика вышла на&nbsp;WEB и&nbsp;в&nbsp;приложении ВКонтакте'],
    ])],
    ['Зачем объединять кабинеты', `<p>Чтобы оценить результаты сообщества, авторам приходилось переключаться между кабинетами. Для&nbsp;клипов, видео и&nbsp;других форматов различались графики, навигация и&nbsp;названия метрик. В&nbsp;приложении часть данных была недоступна</p>
    <div class="stat-row stat-comparison stat-comparison--cabinets">
      ${statisticsMobileScreen('Было', 'cabinets-before.webp', 'comparison', 'Ограниченный набор метрик и инструментов анализа')}
      ${statisticsMobileScreen('Стало', 'cabinets-after.webp', 'comparison', 'Аналитика всех форматов и инструменты WEB-версии')}
    </div>`],
    ['Редизайн WEB-версии', `<p>Я&nbsp;собрала статистику разных форматов в&nbsp;одном разделе и&nbsp;предложила повторять в&nbsp;каждом подразделе три вкладки: «Общее», «Аудитория» и&nbsp;«Контент». Автору достаточно один раз разобраться, где искать нужные данные</p>
    <div class="stat-row stat-row--audience">
      ${statisticsScreen('Вкладка «Аудитория»', 'audience.png', 'audience')}
      ${statisticsScreen('Все источники переходов', 'sources.png', 'sources')}
    </div>
    <p class="stat-copy-break">Когда автор выбирает формат, например «Видео», открывается вкладка «Общее» с&nbsp;ключевыми показателями по&nbsp;этому формату. На&nbsp;вкладке «Контент» он&nbsp;видит таблицу публикаций и&nbsp;может открыть подробную статистику по&nbsp;каждой из&nbsp;них. Структуру вкладок согласовала с&nbsp;командами клипов, видео, историй, каналов, музыки и&nbsp;донатов</p>
    <div class="stat-row stat-row--content">
      ${statisticsScreen('Вкладка «Контент»', 'content.png', 'content')}
      ${statisticsScreen('Подробная статистика', 'details.png', 'details')}
    </div>`],
    ['Статистика в&nbsp;приложении', `<p>На&nbsp;небольшом экране автору нужно переключаться между форматами, менять период и&nbsp;работать с&nbsp;графиками. Для&nbsp;мобильной версии я&nbsp;спроектировала эти&nbsp;сценарии с&nbsp;нуля</p>
    ${statisticsScreens}`],
    ['Библиотека компонентов', `<p>Я&nbsp;собрала графики, таблицы и&nbsp;шаблоны страниц в&nbsp;библиотеку для&nbsp;WEB и&nbsp;приложения. Добавила правила применения и&nbsp;примеры. Смежные команды могут добавлять свои метрики в&nbsp;готовую структуру</p>
    ${statisticsScreen('Компоненты', 'components-dec10.webp', 'library')}`],
    ['Проверка решения на&nbsp;UX-ах', `<p>Для&nbsp;теста WEB-версии я&nbsp;собрала интерактивный прототип. На&nbsp;сессиях выяснилось, что&nbsp;авторам непривычно искать статистику во&nbsp;вкладках по&nbsp;форматам. К&nbsp;запуску мы&nbsp;предусмотрели онбординг и&nbsp;пояснения к&nbsp;метрикам.</p>
      <p>В&nbsp;немодерируемых тестах мобильной версии мы&nbsp;проверили, как&nbsp;авторы меняют период и&nbsp;переключаются между форматами. В&nbsp;тесте первого клика участникам предложили посмотреть, какие охваты были в&nbsp;начале октября, и&nbsp;выбрать, куда&nbsp;нажать</p>
    ${statisticsFirstClick}
    <p class="stat-copy-break">Календарь был закреплён внизу экрана, но&nbsp;участники <mark>путали его&nbsp;с&nbsp;переключателем «По&nbsp;дням»</mark> над&nbsp;графиком. После теста я&nbsp;перенесла календарь под&nbsp;заголовок «Статистика», чтобы показать, что&nbsp;выбранный период относится ко&nbsp;всему разделу</p>
    <div class="stat-row stat-comparison stat-comparison--ux">
      ${statisticsMobileScreen('До&nbsp;UX-ов', 'calendar-before.webp', 'comparison', 'Календарь под графиком путали с сортировкой')}
      ${statisticsMobileScreen('После UX-ов', 'calendar-after.webp', 'comparison', 'Календарь под заголовком задаёт период для всего раздела')}
    </div>
    <p class="stat-copy-break">Администраторы также пропускали вкладки за&nbsp;краем экрана. Я&nbsp;<mark>добавила прокрутку ряда при&nbsp;выборе вкладки</mark>, чтобы была видна часть следующего раздела. Попробуйте нажать «Клипы» или&nbsp;«Видео» в&nbsp;прототипе</p>
    <div class="stat-prototype" id="stat-prototype" tabindex="-1" role="group" aria-label="Прототип мобильной статистики">
      <stat-prototype-device class="stat-prototype-device">
        <div class="stat-prototype-screen">
          <iframe src="test/statistics-mobile/index.html?v=embed-index-dec06" title="Интерактивный прототип статистики" loading="lazy"></iframe>
        </div>
      </stat-prototype-device>
      <div class="stat-prototype-links">
        ${statisticsImage('qr-lime-clear.png', 'QR-код прототипа')}
        <div>
          <a class="stat-prototype-open" href="${statisticsPrototype}" target="_blank" rel="noopener">Открыть прототип отдельно ↗</a>
          <span>Или&nbsp;отсканируйте QR-код, чтобы посмотреть с&nbsp;телефона</span>
        </div>
      </div>
    </div>`],
    ['Что получилось', caseCards([
      ['Релиз', 'На&nbsp;WEB статистика вышла в&nbsp;декабре 2024&nbsp;года, в&nbsp;приложении&nbsp;— через два&nbsp;месяца. Спустя год адаптированную статистику выпустили для&nbsp;профилей'],
      ['Масштабирование', 'Компоненты библиотеки использовали в&nbsp;кабинете автора VK&nbsp;Видео и&nbsp;на&nbsp;страницах монетизации'],
      ['Пресс-релиз', '<a href="https://vk.com/press/authors-data-new" target="_blank" rel="noopener">Анонс VK ↗</a>'],
    ])],
    ['Что сделала&nbsp;бы иначе', '<p>Договорилась&nbsp;бы с&nbsp;продактом до&nbsp;релиза, какие метрики мы&nbsp;будем отслеживать и&nbsp;когда начнём вторую итерацию после сбора данных и&nbsp;обратной связи. Так доработки не&nbsp;потеряются, а&nbsp;деградационная версия не&nbsp;останется основной из-за нехватки ресурсов</p>'],
  ],
};
