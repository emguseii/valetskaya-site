/* Кейсы для модалки (web и mobile). Тексты — из case-1-statistika-short и site-case-descriptions-v1.
   Модалка: полоса прогресса сверху, справа штрихи-навигация по разделам, скроллбара нет. */
// Keep the full-size source available for dense displays and browser zoom.
const caseImageWidths = {
  // Responsive exports are listed from smallest to largest, followed by the original width.
  'statistics/figma/cover-window.webp': [1200, 2400, 4500],
  'statistics/figma/cabinets-before.webp': [540, 900, 1266],
  'statistics/figma/cabinets-after.webp': [540, 1266],
  'statistics/figma/audience.webp': [840, 1200, 2743],
  'statistics/figma/sources.webp': [840, 1200, 3150],
  'statistics/figma/content.webp': [720, 1200, 2988],
  'statistics/figma/details.webp': [720, 1200, 2988],
  'statistics/figma/screen-content-dec10.webp': [360, 540, 900, 1875],
  'statistics/figma/screen-post-dec10.webp': [360, 540, 900, 1875],
  'statistics/figma/screen-donations-dec10.webp': [360, 540, 900, 1875],
  'statistics/figma/components-dec10.webp': [1200, 4767],
  'statistics/figma/first-click-full-tab.webp': [420, 660, 1062],
  'statistics/figma/first-click-new-users.webp': [420, 660, 1062],
  'statistics/figma/first-click-old-tab.webp': [420, 660, 1062],
  'statistics/figma/calendar-before.webp': [540, 1260],
  'statistics/figma/calendar-after.webp': [540, 1260],
  'mediawall/cover-case-dec10.webp': [1120, 1642],
  'mediawall/figma-before-dec10.webp': [540, 960, 1266],
  'mediawall/figma-after-dec10.webp': [540, 960, 1266],
  'mediawall/figma-card-types-formats-dec10.webp': [1000, 1950],
  'mediawall/figma-actions-final.webp': [840, 1120, 1600, 2400],
  'onboarding/entry-test.webp': [600, 1497],
  'onboarding/initial.webp': [1080, 2400],
  'onboarding/context.webp': [720, 1240, 2400],
  'onboarding/no-cover.webp': [800, 2400],
  'onboarding/with-cover.webp': [840, 2400],
  'onboarding/steps.webp': [1120, 2400],
  'onboarding/complete.webp': [720, 2400],
  'notifications/notifications.webp': [1200, 2048, 4539],
};

function caseImageSource(src, eager = false) {
  const [path] = src.split('?');
  const widths = caseImageWidths[path.replace(/^assets\/cases\//, '')];
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  if (!widths) return `src="${src}" ${loading}`;
  const candidates = widths.slice(0, -1).map(width => `${path.replace(/\.webp$/, `-${width}w.webp`)} ${width}w`);
  candidates.push(`${src} ${widths.at(-1)}w`);
  const sizes = eager
    ? '(max-width: 700px) calc(100vw - 44px), min(80vw, 1100px)'
    : 'auto, (max-width: 700px) 100vw, min(80vw, 1100px)';
  return `src="${src}" srcset="${candidates.join(', ')}" sizes="${sizes}" ${loading}`;
}

const statFigure = (file, alt, caption) => `<figure class="cm__figure"><img src="assets/cases/statistics/${file}.webp" loading="lazy" alt="${alt}"><figcaption>${caption}</figcaption></figure>`;

const statGallery = (label, slides) => `<div class="cm__gallery" aria-label="${label}">
  <div class="cm__gallery-track" tabindex="0">
    ${slides.map(([file, caption]) => statFigure(file, caption, caption)).join('')}
  </div>
  <div class="cm__gallery-controls">
    <button type="button" data-gallery-step="-1" aria-label="Предыдущий экран"></button>
    <span class="cm__gallery-caption" aria-live="polite"></span>
    <button type="button" data-gallery-step="1" aria-label="Следующий экран"></button>
  </div>
</div>`;

const statBefore = statGallery('Было', [
  ['blue-geography', 'География аудитории'],
  ['blue-visits', 'Посещаемость и&nbsp;просмотры'],
  ['blue-taps', 'Переходы в&nbsp;разделы']
]);

const statAfter = statGallery('Стало', [
  ['blue-content', 'Контент&nbsp;· таблица публикаций'],
  ['blue-overview', 'Общее&nbsp;· ключевые показатели и&nbsp;динамика'],
  ['blue-audience', 'Аудитория&nbsp;· пол, возраст и&nbsp;источники переходов']
]);

const statMobileComparison = `<div class="cm__compare">
  ${statFigure('blue-mobile-before', 'Старая мобильная статистика с&nbsp;графиками охвата и&nbsp;подписчиков', 'До&nbsp;редизайна&nbsp;· старый прод')}
  ${statFigure('blue-mobile-after', 'Обзор статистики клипов в&nbsp;мобильном приложении', 'После&nbsp;редизайна&nbsp;· обзор по&nbsp;формату')}
</div>`;

const statPeriodComparison = `<div class="cm__compare">
  ${statFigure('blue-period-before', 'Выбор периода под&nbsp;графиком', 'До&nbsp;теста&nbsp;· выбор периода под&nbsp;графиком')}
  ${statFigure('blue-period-after', 'Календарь в&nbsp;верхней части экрана статистики', 'После&nbsp;теста&nbsp;· календарь наверху')}
</div>`;

const caseCards = (entries, modifier = '') => `<dl class="cm__dl${modifier ? ` ${modifier}` : ''}">${entries.map(([label, text]) => `<dt>${label}</dt><dd>${text}</dd>`).join('')}</dl>`;
function caseMediaWindow(title, content, variant, buttons = true) {
  const chromeOnly = title ? '' : ' class="stat-window__chrome"';
  return `<figure class="stat-window stat-window--${variant}">
    <figcaption${chromeOnly}>${buttons ? `<img src="assets/cases/statistics/figma/window-buttons.svg" alt="" width="32" height="8">` : ''}${title}</figcaption>
    <div class="stat-window__body">${content}</div>
  </figure>`;
}

const caseIllustration = title => `<figure class="cm__case-illustration"><img src="assets/case-placeholder.svg" alt="" loading="lazy"><figcaption>${title}</figcaption></figure>`;

const casePeriods = Object.freeze({
  'case-stat': 'Июль–Декабрь 2024',
  'case-path': 'Апрель–Июль 2025',
  'case-car': 'Февраль 2025',
  'case-notifications': 'Ноябрь–Декабрь 2025',
  'case-subs': 'Сентябрь–Октябрь 2025',
  'case-ad': 'Апрель 2026',
  'case-mediawall': 'Август–Сентябрь 2026',
});
const caseYear = id => casePeriods[id].slice(-4);
document.querySelectorAll('[data-case-period], [data-case-year]').forEach(element => {
  const { casePeriod, caseYear: yearOf } = element.dataset;
  const period = yearOf ? caseYear(yearOf) : casePeriods[casePeriod];
  element.textContent = element.matches('.mobile-page .case__meta [data-case-period]')
    ? period.replace(/–\p{Lu}/u, match => match.toLowerCase())
    : period;
});

const mediaWallImage = (file, alt, width, height, revision = '') =>
  `<img ${caseImageSource(`assets/cases/mediawall/figma-${file}.webp${revision ? `?v=${revision}` : ''}`)} width="${width}" height="${height}" alt="${alt}">`;

const mediaWallFigure = (caption, content, variant) => `<figure class="mediawall-figure mediawall-figure--${variant}">
  ${content}
  <figcaption>${caption}</figcaption>
</figure>`;

function onboardingScreen(file, title, width, height, imageWidth, windowWidth, inset, variant = 'onboarding-illustration') {
  return caseMediaWindow(title,
    `<img ${caseImageSource(`assets/cases/onboarding/${file}.webp`)} width="${width}" height="${height}" alt="${title}"
      class="onboarding-image" style="--onboarding-image-width:calc(100% * ${imageWidth} / ${windowWidth});--onboarding-inset:calc(100% * ${inset} / ${windowWidth})">`,
    variant);
}

function caseNdaPanel(
  title = 'Эта задача под&nbsp;NDA',
  text = 'Напишите мне&nbsp;в&nbsp;<a href="https://t.me/emgusei" target="_blank" rel="noopener">Telegram</a>, чтобы&nbsp;обсудить детали',
) {
  return `<div class="mediawall-nda">
    <div class="mediawall-nda__gate">
      <div class="mediawall-nda__prompt">
        <img class="mediawall-nda__lock" src="assets/cases/mediawall/nda-lock.svg" alt="" width="32" height="32">
        <h3>${title}</h3>
        <p>${text}</p>
      </div>
    </div>
  </div>`;
}

window.CASES = {
  'case-mediawall': {
    h: 'Медиастена в&nbsp;профиле',
    meta: ['Mobile'],
    img: 'assets/cases/mediawall/cover-case-dec10.webp',
    sections: [
      ['Коротко', caseCards([
        ['Проблема', 'Ленту нужно листать запись за&nbsp;записью, чтобы оценить автора до&nbsp;подписки'],
        ['Мой вклад', 'Спроектировала сетку, карточки и&nbsp;сценарии взаимодействия для&nbsp;обновлённого профиля'],
        ['Результат', 'Медиастена вышла в&nbsp;обновлении приложения 1&nbsp;декабря&nbsp;2026&nbsp;года'],
      ])],
      ['Контекст', `<p>Перед подпиской посетителю важно понять, чем делится автор. В&nbsp;хронологической ленте записи идут одна за&nbsp;другой, и&nbsp;темы с&nbsp;форматами приходится оценивать по&nbsp;отдельности</p>
        <p>Медиастена показывает публикации рядом: так посетитель может выбрать, что&nbsp;открыть, и&nbsp;быстрее сориентироваться в&nbsp;содержании профиля</p>
        <div class="stat-row mediawall-screens">
          ${mediaWallFigure('Было', mediaWallImage('before-dec10', 'В&nbsp;хронологической ленте трудно оценить контент автора и&nbsp;ориентироваться среди публикаций', 1266, 1731, 'comparison-v2'), 'before')}
          ${mediaWallFigure('Стало', mediaWallImage('after-dec10', 'Сетка облегчает навигацию по&nbsp;публикациям и&nbsp;помогает быстрее оценить контент автора', 1266, 1731, 'comparison-v3'), 'after')}
        </div>`],
      ['Карточки публикаций', `<p>Собрала карточки для&nbsp;разных форматов и&nbsp;состояний: доступных, скрытых, закреплённых и&nbsp;ошибочных</p>
        ${caseMediaWindow('Форматы карточек по&nbsp;типу контента', mediaWallImage('card-types-formats-dec10', 'Форматы карточек по&nbsp;типу контента: посты, клипы, видео, донаты, текстовые публикации и&nbsp;состояния карточек', 1950, 2248, 'layout-v2'), 'mediawall-sheet')}`],
      ['Быстрые действия в&nbsp;предпросмотре', `<p>Долгое нажатие открывает публикацию поверх сетки. Я&nbsp;предложила вынести в&nbsp;предпросмотр действия для&nbsp;посетителя: поставить лайк или&nbsp;перейти к&nbsp;комментариям</p>
        <p>При&nbsp;возврате из&nbsp;ленты сетка сохраняет место просмотра&nbsp;— посетитель продолжает листать профиль без&nbsp;повторного поиска</p>
        <div class="stat-row mediawall-preview-row">
          ${mediaWallFigure('Действия по&nbsp;Long Tap', mediaWallImage('actions-final', 'Меню быстрых действий по&nbsp;долгому нажатию публикации', 2400, 2377), 'actions')}
          ${mediaWallFigure('Демонстрация', `<video controls muted playsinline width="440" height="960" preload="none" poster="assets/cases/mediawall/preview-demo.jpg" aria-label="Демонстрация медиастены в приложении">
            <source src="assets/cases/mediawall/preview-demo-web.mp4" type="video/mp4">
          </video>`, 'video')}
        </div>`],
      ['Что получилось', caseCards([
        ['Запуск', 'Медиастена вошла в&nbsp;обновление приложения 1&nbsp;декабря&nbsp;2026&nbsp;года'],
        ['Пресс-релиз', '<a href="https://vk.company.ru/ru/press/releases/12539/" target="_blank" rel="noopener">Анонс обновления&nbsp;↗</a>'],
      ])],
      ['План A/B‑теста', `<p>Планировали проверить гипотезу: медиастена помогает быстрее оценить автора и&nbsp;повышает конверсию в&nbsp;подписку. В&nbsp;тест включали профили, где среди нескольких последних записей преобладали публикации с&nbsp;медиа; контрольная группа видела прежнюю ленту, тестовая&nbsp;— медиастену</p>
        <p>Основные метрики&nbsp;— подписки и&nbsp;добавления в&nbsp;друзья; дополнительные&nbsp;— время в&nbsp;профиле и&nbsp;взаимодействия с&nbsp;публикациями. Если гипотеза подтвердится, медиастену планировали доработать&nbsp;— эти сценарии представлены ниже</p>`],
      ['Доработки под&nbsp;NDA', caseNdaPanel(), { headingInContent: true }],
    ],
  },
  'case-stat': {
    h: 'Статистика ВКонтакте',
    meta: ['WEB', 'Mobile'],
    lead: 'Спроектировала единый раздел статистики сообществ для&nbsp;веба и&nbsp;приложения',
    img: 'assets/cases/statistics/blue-cover.webp',
    next: { id: 'case-path', title: 'Путь нового автора' },
    sections: [
      ['Коротко', caseCards([
        ['Проблема', 'Чтобы оценить результаты сообщества, авторам приходилось переключаться между восемью кабинетами статистики'],
        ['Мой вклад', 'Спроектировала десять разделов для&nbsp;веба и&nbsp;с&nbsp;нуля&nbsp;— мобильную версию и&nbsp;графики'],
        ['Результат', 'Раздел вышел на&nbsp;вебе и&nbsp;в&nbsp;приложении. Компоненты переиспользовали в&nbsp;VK Видео и&nbsp;монетизации'],
      ])],
      ['Зачем объединять кабинеты', '<p>Статистика сообщества, клипов, видео и&nbsp;других форматов жила в&nbsp;восьми отдельных кабинетах. У&nbsp;них были разные графики, навигация и&nbsp;названия метрик. В&nbsp;приложении часть данных была недоступна</p>'],
      ['Было', statBefore],
      ['Редизайн веб-версии', '<p>Я&nbsp;спроектировала новый раздел статистики, где автор может анализировать разные форматы контента сообщества в&nbsp;одном месте</p><p>Для&nbsp;веба подготовила макеты десяти разделов. На&nbsp;вкладке «Общее» я&nbsp;собрала ключевые показатели сообщества. Чтобы посмотреть статистику клипов, автор может перейти в&nbsp;раздел «Клипы», а&nbsp;данные по&nbsp;конкретной публикации открыть из&nbsp;таблицы. Вкладки согласовала с&nbsp;командами клипов, видео, музыки и&nbsp;донатов</p>'],
      ['Стало', statAfter],
      ['Статистика в&nbsp;приложении', '<p>Мобильную версию единой статистики спроектировала с&nbsp;нуля. На&nbsp;небольшом экране отдельно продумала навигацию по&nbsp;форматам, отображение графиков и&nbsp;управление ими</p>' + statMobileComparison],
      ['Библиотека компонентов', '<p>С&nbsp;нуля спроектировала графики для&nbsp;статистики и&nbsp;собрала их&nbsp;вместе с&nbsp;таблицами и&nbsp;шаблонами страниц в&nbsp;локальную библиотеку. Команды могли добавлять свои метрики и&nbsp;переиспользовать общую структуру раздела и&nbsp;её&nbsp;компоненты</p><figure class="cm__figure"><img src="assets/statistics-library-transparent.webp" alt="Обзор библиотеки компонентов статистики" loading="lazy"><figcaption>Графики, таблицы и&nbsp;шаблоны страниц для&nbsp;статистики на&nbsp;вебе и&nbsp;в&nbsp;приложении</figcaption></figure>'],
      ['Что показал тест', '<p>Для&nbsp;веб-теста я&nbsp;собрала интерактивный прототип. На&nbsp;сессиях увидели, что авторам непривычно искать статистику во&nbsp;вкладках по&nbsp;форматам. Для&nbsp;запуска команда предусмотрела онбординг и&nbsp;пояснения к&nbsp;метрикам</p><p>В&nbsp;немодерируемом тесте администраторы сообществ с&nbsp;трудом находили вкладки за&nbsp;краем экрана и&nbsp;путали календарь внизу с&nbsp;переключателем «по&nbsp;дням»</p><p>После&nbsp;теста я&nbsp;перенесла общий календарь наверх и&nbsp;добавила прокрутку ряда при&nbsp;выборе вкладки, чтобы показать соседние разделы</p>' + statPeriodComparison],
      ['Что получилось', '<dl class="cm__dl"><dt>Релиз</dt><dd>Единая статистика вышла на&nbsp;вебе в&nbsp;декабре&nbsp;2024&nbsp;года, в&nbsp;приложении&nbsp;— через&nbsp;два месяца</dd><dt>Переиспользование</dt><dd>Компоненты библиотеки использовали в&nbsp;кабинете автора VK Видео и&nbsp;на&nbsp;страницах монетизации</dd><dt>Пресс-релиз</dt><dd><a href="https://vk.com/press/authors-data-new">Анонс ВКонтакте&nbsp;↗</a></dd></dl>'],
      ['Что сделала&nbsp;бы иначе', '<p>С&nbsp;самого начала проверяла&nbsp;бы ключевые решения на&nbsp;обеих платформах и&nbsp;заранее договорилась&nbsp;бы о&nbsp;метриках после&nbsp;запуска.</p>']
    ]
  },
  'case-path': {
    h: 'Как помочь новому автору <em>не&nbsp;бросить сообщество</em>',
    meta: ['WEB', 'Mobile'],
    img: 'assets/cases/onboarding/case-cover.webp',
    sections: [
      ['Коротко', caseCards([
        ['Проблема', 'Новые авторы часто бросали сообщества в&nbsp;первые месяцы. Чтобы попасть в&nbsp;рекомендации, нужно было оформить сообщество и&nbsp;начать регулярно публиковать'],
        ['Мой вклад', 'Сократила создание сообщества до&nbsp;одного экрана и&nbsp;спроектировала онбординг'],
        ['Результат', 'В&nbsp;A/B‑тесте на&nbsp;Android полностью оформленных сообществ стало примерно на&nbsp;16% больше'],
      ])],
      ['Точка входа в&nbsp;создание сообщества', `
        <p>Конверсия в&nbsp;создание сообщества была низкой: люди нажимали «+», но&nbsp;не&nbsp;продолжали создание. Мы&nbsp;предположили, что&nbsp;часть людей нажимала из&nbsp;любопытства. В&nbsp;исследовании больше половины участников не&nbsp;понимали, что&nbsp;«+» открывает создание сообщества</p>
        <div class="stat-row onboarding-test-panels onboarding-compact-media">${onboardingScreen('entry-ten-second', 'Тест 10&nbsp;секунд', 2400, 775, 616, 624, 20, 'onboarding-research')}${onboardingScreen('entry-expectation', 'Тест на&nbsp;понятность', 1004, 792, 252, 264, 20, 'onboarding-research')}</div>
        <p>Я&nbsp;провела немодерируемое исследование трёх вариантов кнопки. Подпись «Создать&nbsp;сообщество» оказалась самой заметной и&nbsp;понятной. Мы&nbsp;засомневались, что&nbsp;люди отличат кнопку создания от&nbsp;перехода в&nbsp;подписки. Я&nbsp;провела тест первого клика</p>
        <p>Участникам предложили открыть свои подписки на&nbsp;экране «Сообщества»</p>
        ${onboardingScreen('entry-test', 'Карта первых кликов при&nbsp;поиске подписок', 1497, 1530, 462, 900, 24)}
        <p>Кнопку «Создать&nbsp;сообщество» почти не&nbsp;путали с&nbsp;переходом в&nbsp;подписки. На&nbsp;неё первым кликом нажали 5&nbsp;из&nbsp;226&nbsp;участников (2%)</p>
        <p>Мы&nbsp;выбрали кнопку «Создать»: разница в&nbsp;результатах была небольшой, а&nbsp;вариант «Создать&nbsp;сообщество» обходился дороже в&nbsp;разработке</p>
      `],
      ['Оформление сообщества', `
        <p>Я&nbsp;спроектировала контекстный онбординг, который предлагает заполнить описание, добавить контакты, аватар и&nbsp;обложку прямо на&nbsp;странице сообщества. Мы&nbsp;с&nbsp;командой проверили, может&nbsp;ли он&nbsp;заменить отдельные экраны оформления после создания сообщества</p>
        <p>В&nbsp;тесте без&nbsp;прежних экранов оформления авторы реже заполняли описание и&nbsp;контакты и&nbsp;реже приглашали друзей. Поэтому мы&nbsp;сохранили эти экраны после создания сообщества и&nbsp;добавили к&nbsp;ним контекстный онбординг</p>
        ${onboardingScreen('initial', 'Первые экраны после создания сообщества', 2400, 1124, 824, 900, 28)}
        ${onboardingScreen('context', 'Раскрытые контекстные подсказки', 2400, 1792, 562, 900, 28)}
      `],
      ['Обложка сообщества', `
        <p>Я&nbsp;также предложила обновить страницу загрузки обложки и&nbsp;проработала, как автор может добавить, сменить или удалить обложку</p>
        <div class="stat-row onboarding-screens onboarding-cover-grid">${onboardingScreen('no-cover', 'Установка обложки', 2400, 1387, 630, 900, 28)}${onboardingScreen('with-cover', 'Есть обложка', 2400, 2274, 344, 444, 28)}${onboardingScreen('live-cover', 'Есть живая обложка', 2400, 2274, 344, 444, 28)}</div>
      `],
      ['Первые шаги автора', `
        <p>Аналитика показывала, что отток был особенно высоким в&nbsp;первые 120&nbsp;дней ведения сообщества. Отсутствие роста подписчиков сильнее демотивировало авторов, чем отписки. При&nbsp;этом в&nbsp;рекомендации попадали только оформленные и&nbsp;активные сообщества: с&nbsp;аватаркой, обложкой, описанием и&nbsp;регулярными публикациями</p>
        <p>Я&nbsp;предложила показывать путь к&nbsp;этим условиям по&nbsp;шагам: оформить сообщество, опубликовать первые посты, набрать подписчиков, затем публиковать регулярно. Следующий шаг открывался после выполнения предыдущего, чтобы автор мог сосредоточиться на&nbsp;текущей задаче</p>
        ${onboardingScreen('steps', 'Пошаговый онбординг', 2400, 1836, 868, 900, 28, 'onboarding-steps')}
        <p>После повторного закрытия онбординг больше не&nbsp;появляется</p>
        ${onboardingScreen('dismiss', 'Логика скрытия блоков', 2400, 611, 860, 900, 28)}
        <p>После прохождения онбординга или закрытия последнего блока автор видит окно со&nbsp;ссылками на&nbsp;полезные материалы</p>
        ${onboardingScreen('complete', 'Завершение онбординга', 2400, 1387, 564, 900, 28)}
      `],
      ['Что получилось', '<p>В&nbsp;21‑дневном A/B‑тесте мы&nbsp;проверили, помогает&nbsp;ли пошаговый онбординг авторам оформить сообщество и&nbsp;опубликовать первые посты</p>' + caseCards([
        ['Упростила создание', 'Заменила несколько обязательных экранов одной формой.<br>Чтобы пройти онбординг, создайте новое сообщество в&nbsp;приложении ВКонтакте'],
        ['Оформление', 'На&nbsp;Android полностью оформленных сообществ стало примерно на&nbsp;16% больше'],
        ['Публикации', 'Доля авторов, опубликовавших от&nbsp;пяти постов, выросла примерно на&nbsp;10% на&nbsp;iOS и&nbsp;Android'],
        ['Масштабирование', 'Онбординг адаптировали для&nbsp;бизнес‑сообществ'],
      ])],
      ['Что сделала&nbsp;бы иначе', '<p>Оценить результаты A/B‑теста было сложно: мы&nbsp;запустили несколько изменений одновременно. Я&nbsp;бы сначала проверила подсказки в&nbsp;самом сообществе, сохранив экраны оформления. Затем отдельно протестировала&nbsp;бы сценарий без&nbsp;этих экранов. Так было&nbsp;бы проще понять, как каждое изменение влияет на&nbsp;заполнение сообщества.</p><p>Также я&nbsp;бы проверила, сохраняется&nbsp;ли эффект от&nbsp;пошагового онбординга в&nbsp;долгосрочной перспективе</p>']
    ]
  },
  'case-car': {
    h: 'Как мы&nbsp;тестировали карусель <em>«Авторы для&nbsp;вас»</em>',
    meta: ['Mobile'],
    lead: 'При&nbsp;обновлении ленты команда проверяла, как дизайн карусели влияет на&nbsp;подписки и&nbsp;переходы в&nbsp;сообщества. Результаты на&nbsp;iOS и&nbsp;Android различались.',
    img: 'assets/carousel-cover.webp',
    sections: [
      ['Коротко', caseCards([
        ['Проблема', 'По&nbsp;карточке в&nbsp;ленте пользователю нужно понять, стоит&nbsp;ли открыть сообщество или подписаться'],
        ['Моя роль', 'Спроектировала варианты карусели. Вместе с&nbsp;продактом и&nbsp;аналитиком разобрала результаты по&nbsp;платформам и&nbsp;сформулировала гипотезы для&nbsp;следующих тестов'],
        ['Результат', 'В&nbsp;A/B-тесте варианты с&nbsp;крупными карточками дали больше подписок на&nbsp;Android. На&nbsp;iOS оставили прежние карточки, чтобы оценить их&nbsp;после&nbsp;обновления приложения'],
      ])],
      ['Что проверяли', '<p>В&nbsp;серии A/B-тестов меняли оформление кнопок, проверяли роль перехода «Показать больше» и&nbsp;сравнивали варианты с&nbsp;крупными карточками</p>'],
      ['Что получилось', caseCards([
        ['Android', 'В&nbsp;A/B-тесте оба варианта с&nbsp;крупными карточками увеличили число подписок из&nbsp;карусели'],
        ['iOS', 'У&nbsp;крупных карточек стало меньше показов и&nbsp;открытий. Оставили прежние, чтобы проверить их&nbsp;в&nbsp;обновлённом приложении'],
      ])],
      ['Что сделала&nbsp;бы иначе', '<p>Я&nbsp;бы пересмотрела саму карусель и&nbsp;попробовала показать в&nbsp;карточке пример контента автора. Лента уже рекомендует посты других авторов. Я&nbsp;бы проверила, помогает&nbsp;ли&nbsp;такой пример в&nbsp;карточке понять, зачем подписываться, и&nbsp;становится&nbsp;ли&nbsp;подписок больше</p>']
    ]
  },
  'case-notifications': {
    h: 'Уведомления от сообщества',
    meta: ['WEB', 'Mobile'],
    img: null,
    sections: [
      ['Проблема', '<p>VK Спорт публиковал около 30 постов в&nbsp;день — примерно 850 в&nbsp;месяц, с&nbsp;сезонными колебаниями. Подписчик получал уведомления о&nbsp;каждом посте, хотя мог интересоваться только одним или&nbsp;несколькими видами спорта. В&nbsp;исследовании среди причин отключения уведомлений называли их&nbsp;избыток и&nbsp;нерелевантные публикации</p>'],
      ['Контекст', '<p>На&nbsp;встрече эмпатии я&nbsp;собрала наблюдения по&nbsp;четырём участникам. Им&nbsp;хотелось получать уведомления только о&nbsp;некоторых форматах.</p><p>Колокольчик было легко пропустить, а&nbsp;после сохранения не&nbsp;хватало заметного подтверждения. Поэтому настройку важно показывать рядом с&nbsp;интересующим контентом и&nbsp;ясно сообщать о&nbsp;результате</p>'],
      ['Вклад и результат', caseCards([
        ['Мой вклад', 'Я&nbsp;изучила механики смежных команд и&nbsp;спроектировала выбор формата в&nbsp;трёх точках: после подписки, лайка и&nbsp;повторного визита'],
        ['Результат', 'В&nbsp;VK Спорт я&nbsp;защитила решение и&nbsp;подготовила макеты к&nbsp;разработке. Также масштабировала решение на&nbsp;все сообщества'],
      ], 'cm__dl--pair'), { headingInContent: true }],
      ['Варианты настройки уведомлений', `<figure class="cm__case-illustration cm__notification-image"><img ${caseImageSource('assets/cases/notifications/notifications.webp')} width="4539" height="2400" alt="Варианты настройки уведомлений от сообщества"></figure>`, { headingInContent: true }],
      ['Под&nbsp;NDA', caseNdaPanel(), { headingInContent: true }],
    ],
  }
};

const paperComparison = `<div class="cm__compare">
  ${statFigure('blue-mobile-before', 'Старая мобильная статистика', 'Было')}
  ${statFigure('blue-mobile-after', 'Статистика клипов после&nbsp;редизайна', 'Стало')}
</div>`;

const paperPeriodComparison = `<div class="cm__compare cm__compare--period">
  ${[
    ['До&nbsp;теста', 'before', 'Выбор периода внизу экрана'],
    ['После&nbsp;теста', 'after', 'Календарь наверху'],
  ].map(([label, file, caption]) => `<figure class="cm__figure">
    <span class="cm__compare-label">${label}</span>
    <div class="cm__period cm__period--${file}">
      <div class="cm__period-screen"><img src="test/paper-case/period-${file}.png" alt="${caption}" loading="lazy"></div>
      <img class="cm__period-arrow" src="test/paper-case/period-arrow.svg" alt="" width="59" height="98" loading="lazy">
    </div>
    <figcaption>${caption}</figcaption>
  </figure>`).join('')}
</div>`;

const caseOrder = [
  ['case-stat', 'Статистика ВКонтакте'],
  ['case-mediawall', 'Медиастена в&nbsp;профиле'],
  ['case-path', 'Путь автора'],
  ['case-notifications', 'Кастомные уведомления'],
];

window.openCaseModal = function (modal, body, id) {
  const theme = new URLSearchParams(location.search).get('case-theme') ?? 'window';
  const figmaStatistics = id === 'case-stat' && theme === 'window' && typeof statisticsCase !== 'undefined';
  const c = figmaStatistics ? statisticsCase : CASES[id];
  if (!c) return false;
  const listedCases = [...document.querySelectorAll('[data-case-sequence] > a[href^="#case-"]')]
    .map(link => caseOrder.find(([key]) => key === link.hash.slice(1)))
    .filter(Boolean);
  const navigationOrder = listedCases.some(([key]) => key === id) ? listedCases : caseOrder;
  const index = navigationOrder.findIndex(([key]) => key === id);
  const previous = navigationOrder[(index + navigationOrder.length - 1) % navigationOrder.length];
  const next = navigationOrder[(index + 1) % navigationOrder.length];
  const page = document.documentElement;
  const typePreview = page.dataset.typePreview;
  const textOnlyNavigation = !typePreview || typePreview === 'system';
  const caseLink = ([key, title], label, direction) => {
    const text = `<span>${label}</span>`;
    const name = `<strong>${title}</strong>`;
    if (textOnlyNavigation) {
      const arrowFile = direction === 'forward' ? 'case-icon-arrow-next.svg' : 'case-icon-arrow.svg';
      const arrow = `<img class="cm__next-arrow" src="assets/${arrowFile}" alt="" width="20" height="20">`;
      const shortLabel = direction === 'forward' ? 'Дальше' : 'Назад';
      return `<a class="cm__next-${direction}" href="#${key}" aria-label="${shortLabel}. ${label} — ${title}"><div class="cm__next-copy"><span>${shortLabel}</span>${name}</div>${arrow}</a>`;
    }
    const image = CASES[key].img ?? 'assets/case-placeholder.svg';
    const thumbnail = `<img src="${image}" alt="" loading="lazy">`;
    const content = typePreview ? text + thumbnail + name : `${thumbnail}<div>${text}${name}</div>`;
    return `<a href="#${key}">${content}</a>`;
  };
  const sky = id === 'case-stat' && theme === 'sky';
  const mediaWallLayout = id === 'case-mediawall' && theme === 'window';
  const onboardingLayout = id === 'case-path' && theme === 'window';
  const featureLayout = mediaWallLayout || onboardingLayout;
  const statisticsLayout = figmaStatistics || featureLayout;
  const windows = theme === 'window' && !statisticsLayout;
  const creamStudy = (id === 'case-stat' && ['lines', 'white', 'bluewash', 'navy'].includes(theme));
  const reader = creamStudy || sky || (id === 'case-stat' && theme === 'reader');
  const paper = reader || (id === 'case-stat' && theme === 'paper');
  let secs = paper ? c.sections.map(([title, content]) => [
    title,
    content.replace(statMobileComparison, paperComparison).replace(statPeriodComparison, paperPeriodComparison),
  ]) : c.sections;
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
  const platformMeta = paper && id === 'case-stat' ? ['WEB', 'Mobile', 'Продуктовый дизайн'] : c.meta;
  const period = page.classList.contains('case-meta-plain')
    ? casePeriods[id].replace(/(^|[–-])([а-яё])/gi, (_, separator, letter) => separator + letter.toLocaleUpperCase('ru'))
    : casePeriods[id];
  const meta = [figmaStatistics ? 'Июль–Декабрь&nbsp;2024' : period, ...platformMeta];
  const lead = c.lead ? `<p class="cm__lead">${c.lead}</p>` : '';
  const placeholder = (windows || onboardingLayout) && !['case-stat', 'case-notifications'].includes(id);
  const coverSource = placeholder ? c.img || 'assets/case-placeholder.svg' : sky ? 'test/sky-case/imgImage.png' : c.img;
  const mediawallCoverSize = id === 'case-mediawall' && coverSource === c.img ? ' width="1642" height="986"' : '';
  const coverImage = coverSource ? `<img ${caseImageSource(coverSource, true)}${id === 'case-path' ? ' width="1440" height="840"' : mediawallCoverSize} alt="${id === 'case-mediawall' ? 'Сетка профиля ВКонтакте и примеры карточек публикаций' : ''}">` : '';
  const cover = figmaStatistics ? c.cover : featureLayout ? caseMediaWindow('', coverImage, 'mediawall-cover') :
    windows && coverImage ? caseMediaWindow('', coverImage, 'case-cover') :
    coverSource ? `<img class="cm__img" ${caseImageSource(coverSource, true)} alt="">` : '';
  const caseCover = id === 'case-path' ? '' : cover;
  const illustrationTitles = {
    'case-car': { 'Что проверяли': 'Варианты карусели' },
  }[id];
  if (placeholder && illustrationTitles) {
    secs = secs.map(([title, content]) => [
      title, content + (illustrationTitles[title] ? caseIllustration(illustrationTitles[title]) : ''),
    ]);
  }
  body.classList.toggle('cm--statistics', id === 'case-stat' && !figmaStatistics);
  modal.classList.toggle('case-modal--figma-statistics', statisticsLayout);
  modal.classList.toggle('case-modal--editorial', theme === 'window' && ['case-mediawall', 'case-path', 'case-notifications'].includes(id));
  modal.classList.toggle('case-modal--mediawall', mediaWallLayout);
  modal.classList.toggle('case-modal--feature', featureLayout);
  modal.classList.toggle('case-modal--onboarding', onboardingLayout);
  modal.classList.toggle('case-modal--paper', paper);
  modal.classList.toggle('case-modal--reader', reader);
  modal.classList.toggle('case-modal--sky', sky);
  if (creamStudy) modal.dataset.creamStudy = theme === 'window' ? 'navy' : theme;
  else delete modal.dataset.creamStudy;
  modal.classList.toggle('case-modal--windows', windows);
  const shell = modal.querySelector('.case-modal__shell');
  shell.querySelector(':scope > .cm__nav')?.remove();
  body.innerHTML = `<nav class="cm__nav" aria-label="Разделы кейса">${[paper || statisticsLayout ? 'Обзор' : 'Начало', ...secs.map(s => s[0])].map((t, i) => `<a href="#" data-i="${i}" aria-label="${t.replace(/&nbsp;/g, ' ')}"><span>${t}</span></a>`).join('')}</nav>
    <section class="cm__sec" data-i="0"><h2 class="cm__h" id="modal-h">${c.h}</h2>
      <div class="cm__meta">${meta.map(m => `<span class="chip">${m}</span>`).join('')}</div>
      ${paper || windows || statisticsLayout ? caseCover + lead : lead + caseCover}</section>
    ${secs.map(([title, content, options], i) => `<section class="cm__sec${title === 'Что получилось' ? ' cm__sec--results' : ''}" data-i="${i + 1}">${options?.headingInContent ? '' : `<h3 class="cm__h3">${title}</h3>`}${content.replace(/(<dt>.*?<\/dd>)/g, '<div>$1</div>')}</section>`).join('')}
    <nav class="cm__next${textOnlyNavigation ? ' cm__next--text' : ''}" aria-label="Другие кейсы">
      ${caseLink(previous, 'Предыдущий кейс', 'previous')}
      ${caseLink(next, 'Следующий кейс', 'forward')}
    </nav>`;
  if (windows || onboardingLayout) {
    for (const figure of body.querySelectorAll('.cm__sec :is(.cm__figure, .cm__case-illustration)')) {
      if (figure.closest('.cm__gallery, .cm__compare')) continue;
      const caption = figure.querySelector('figcaption');
      const screen = figure.querySelector('img');
      if (caption && screen) figure.outerHTML = caseMediaWindow(caption.innerHTML, screen.outerHTML, 'case-illustration');
    }
  }
  if (id === 'case-stat' && (paper || theme === 'light')) {
    const contextLink = body.querySelector('.cm__nav a[data-i="2"]');
    contextLink.setAttribute('aria-label', 'Контекст');
    contextLink.querySelector('span').textContent = 'Контекст';
    for (const [section, label] of [[7, 'Локальная библиотека'], [8, 'UX-тесты мобильной навигации']]) {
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
  if (windows) modal.classList.add('case-modal--grouped');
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
        caption.textContent = slides[current].querySelector("figcaption").textContent;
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
  const scrollToCaseElement = (element, offset = 24) => {
    scroller.scrollTo({
      top: Math.max(0, sectionTop(element) - offset),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };
  const prototypeJump = shell.querySelector('.stat-prototype-jump');
  const prototype = figmaStatistics ? body.querySelector('#stat-prototype') : null;
  if (prototypeJump) {
    prototypeJump.hidden = !prototype;
    prototypeJump.onclick = prototype ? () => {
      prototype.focus({ preventScroll: true });
      scrollToCaseElement(prototype, 48);
    } : null;
  }
  const upd = () => {
    if (prototypeJump && prototype) prototypeJump.hidden = scroller.scrollTop > 12;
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
  const nav = body.querySelector('.cm__nav');
  if (onboardingLayout) shell.append(nav);
  const { signal } = modal.caseLayout;
  const demo = body.querySelector('.mediawall-figure--video video');
  if (demo) {
    let playOnVisibility = true;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || modal.hidden) {
        if (!demo.paused && !demo.ended) playOnVisibility = true;
        demo.pause();
      } else if (entry.intersectionRatio >= .4 && playOnVisibility && !demo.ended && !reducedMotion.matches) {
        playOnVisibility = false;
        if (demo.paused) demo.play().catch(() => {});
      }
    }, { root: scroller, threshold: [0, .4] });
    visibility.observe(demo);
    signal.addEventListener('abort', () => {
      visibility.disconnect();
      demo.pause();
    }, { once: true });
  }

  scroller.addEventListener('pointermove', ({ pointerType }) => {
    if (pointerType === 'mouse' && nav.contains(document.activeElement)) {
      nav.dataset.pointer = '';
    }
  }, { signal, passive: true });
  scroller.addEventListener('keydown', () => {
    delete nav.dataset.pointer;
  }, { signal });
  scroller.onscroll = upd; upd();
  links.forEach((a, i) => a.onclick = e => { e.preventDefault(); scrollToCaseElement((onboardingLayout && sections[i].querySelector('h2, h3')) || sections[i]); });
  return true;
};
