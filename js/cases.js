/* Кейсы для модалки (web и mobile). Тексты — из case-1-statistika-short и site-case-descriptions-v1.
   Модалка: полоса прогресса сверху, справа штрихи-навигация по разделам, скроллбара нет. */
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

const caseCards = entries => `<dl class="cm__dl">${entries.map(([label, text]) => `<dt>${label}</dt><dd>${text}</dd>`).join('')}</dl>`;
function caseMediaWindow(title, content, variant, buttons = true) {
  return `<figure class="stat-window stat-window--${variant}">
    <figcaption>${buttons ? `<img src="assets/cases/statistics/figma/window-buttons.svg" alt="" width="32" height="8">` : ''}${title}</figcaption>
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
  element.textContent = yearOf ? caseYear(yearOf) : casePeriods[casePeriod];
});

const mediaWallScreen = (file, caption, alt, variant) => caseMediaWindow(
  caption,
  `<img src="assets/cases/mediawall/figma-${file}.png?v=20261207-assets" alt="${alt}" loading="lazy">`,
  variant,
);

function onboardingScreens(screens) {
  const windows = screens.map(([file, caption]) => caseMediaWindow(
    caption,
    `<img src="assets/cases/onboarding/${file}.png" alt="${caption}" loading="lazy">`,
    'phone',
  ));
  return `<div class="stat-row onboarding-screens">${windows.join('')}</div>`;
}

window.CASES = {
  'case-mediawall': {
    h: 'Медиастена в&nbsp;профиле',
    meta: ['Mobile'],
    img: 'assets/cases/mediawall/case-cover-final.png',
    sections: [
      ['Коротко', caseCards([
        ['Проблема', 'Ленту нужно листать запись за&nbsp;записью, чтобы оценить автора до&nbsp;подписки'],
        ['Мой вклад', 'Спроектировала сетку, карточки и&nbsp;сценарии взаимодействия для&nbsp;обновлённого профиля'],
        ['Результат', 'Медиастена вышла в&nbsp;обновлении приложения 1&nbsp;декабря&nbsp;2026&nbsp;года'],
      ])],
      ['Контекст', `<p>Перед подпиской посетителю важно понять, чем делится автор. В&nbsp;хронологической ленте записи идут одна за&nbsp;другой, и&nbsp;темы с&nbsp;форматами приходится оценивать по&nbsp;отдельности</p>
        <p>Медиастена показывает публикации рядом: так посетитель может выбрать, что&nbsp;открыть, и&nbsp;быстрее сориентироваться в&nbsp;содержании профиля</p>
        <div class="stat-row mediawall-screens">
          ${mediaWallScreen('before-final', 'Было', 'Профиль с&nbsp;хронологической лентой публикаций', 'phone')}
          ${mediaWallScreen('after', 'Стало', 'Тот&nbsp;же профиль с&nbsp;сеткой публикаций', 'phone')}
        </div>`],
      ['Карточки публикаций', `<p>Собрала карточки для&nbsp;разных форматов и&nbsp;состояний: доступных, скрытых, закреплённых и&nbsp;ошибочных</p>
        ${mediaWallScreen('formats-final', 'Карточки и&nbsp;состояния публикаций', 'Карточки постов для&nbsp;близких друзей, закреплённых публикаций, контента 18+, блокировки, загрузки, ошибки и&nbsp;удалённого контента', 'mediawall-sheet')}`],
      ['Быстрые действия в&nbsp;предпросмотре', `<p>Долгое нажатие открывает публикацию поверх сетки. Я&nbsp;предложила вынести в&nbsp;предпросмотр действия для&nbsp;посетителя: поставить лайк или&nbsp;перейти к&nbsp;комментариям</p>
        <p>При&nbsp;возврате из&nbsp;ленты сетка сохраняет место просмотра&nbsp;— посетитель продолжает листать профиль без&nbsp;повторного поиска</p>
        <div class="stat-row mediawall-preview-row mediawall-preview-row--matched">
          ${mediaWallScreen('actions-final', 'Действия по&nbsp;Long tap', 'Меню быстрых действий по&nbsp;долгому нажатию публикации', 'mediawall-sheet')}
          ${caseMediaWindow('Демонстрация', `<video controls playsinline preload="none" poster="assets/cases/mediawall/preview-demo.jpg" aria-label="Демонстрация медиастены в приложении">
            <source src="assets/cases/mediawall/preview-demo-final.mp4" type="video/mp4">
          </video>`, 'mediawall-video')}
        </div>`],
      ['Что получилось', caseCards([
        ['Запуск', 'Медиастена вошла в&nbsp;обновление приложения 1&nbsp;декабря&nbsp;2026&nbsp;года'],
        ['Пресс-релиз', '<a href="https://vk.company.ru/ru/press/releases/12539/" target="_blank" rel="noopener">Анонс обновления&nbsp;↗</a>'],
      ])],
      ['План A/B‑теста', `<p>Планировали проверить гипотезу: медиастена помогает быстрее оценить автора и&nbsp;повышает конверсию в&nbsp;подписку. В&nbsp;тест включали профили, где среди нескольких последних записей преобладали публикации с&nbsp;медиа; контрольная группа видела прежнюю ленту, тестовая&nbsp;— медиастену</p>
        <p>Основные метрики&nbsp;— подписки и&nbsp;добавления в&nbsp;друзья; дополнительные&nbsp;— время в&nbsp;профиле и&nbsp;взаимодействия с&nbsp;публикациями. Если гипотеза подтвердится, медиастену планировали доработать&nbsp;— эти сценарии представлены ниже</p>`],
      ['Доработки под&nbsp;NDA', `<div class="mediawall-nda">
        <div class="mediawall-nda__gate">
          <div class="mediawall-nda__prompt">
            <img class="mediawall-nda__lock" src="assets/cases/mediawall/nda-lock.svg" alt="" width="56" height="56">
            <h4>Доработки под&nbsp;NDA</h4>
            <p>Материалы о&nbsp;запланированных доработках медиастены под&nbsp;NDA. Напишите мне&nbsp;в&nbsp;<a href="https://t.me/emgusei" target="_blank" rel="noopener">Telegram</a>, чтобы&nbsp;обсудить детали</p>
          </div>
        </div>
      </div>`],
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
        ['Задача', 'Объединить восемь кабинетов статистики сообществ в&nbsp;одном разделе'],
        ['Мой вклад', 'Спроектировала десять разделов для&nbsp;веба и&nbsp;с&nbsp;нуля&nbsp;— мобильную версию и&nbsp;графики'],
        ['Результат', 'Раздел вышел на&nbsp;вебе и&nbsp;в&nbsp;приложении. Компоненты переиспользовали в&nbsp;VK Видео и&nbsp;монетизации'],
      ])],
      ['Зачем объединять кабинеты', '<p>Статистика сообщества, клипов, видео и&nbsp;других форматов жила в&nbsp;восьми отдельных кабинетах. У&nbsp;них были разные графики, навигация и&nbsp;названия метрик. В&nbsp;приложении часть данных была недоступна</p>'],
      ['Было', statBefore],
      ['Редизайн веб-версии', '<p>Я&nbsp;спроектировала новый раздел статистики, где автор может анализировать разные форматы контента сообщества в&nbsp;одном месте</p><p>Для&nbsp;веба подготовила макеты десяти разделов. На&nbsp;вкладке «Общее» я&nbsp;собрала ключевые показатели сообщества. Чтобы посмотреть статистику клипов, автор может перейти в&nbsp;раздел «Клипы», а&nbsp;данные по&nbsp;конкретной публикации открыть из&nbsp;таблицы. Вкладки согласовала с&nbsp;командами клипов, видео, музыки и&nbsp;донатов</p>'],
      ['Стало', statAfter],
      ['Статистика в&nbsp;приложении', '<p>Мобильную версию единой статистики спроектировала с&nbsp;нуля. На&nbsp;небольшом экране отдельно продумала навигацию по&nbsp;форматам, отображение графиков и&nbsp;управление ими</p>' + statMobileComparison],
      ['Библиотека компонентов', '<p>С&nbsp;нуля спроектировала графики для&nbsp;статистики и&nbsp;собрала их&nbsp;вместе с&nbsp;таблицами и&nbsp;шаблонами страниц в&nbsp;локальную библиотеку. Команды могли добавлять свои метрики и&nbsp;переиспользовать общую структуру раздела и&nbsp;её&nbsp;компоненты</p><figure class="cm__figure"><img src="assets/statistics-library-transparent.png" alt="Обзор библиотеки компонентов статистики" loading="lazy"><figcaption>Графики, таблицы и&nbsp;шаблоны страниц для&nbsp;статистики на&nbsp;вебе и&nbsp;в&nbsp;приложении</figcaption></figure>'],
      ['Что показал тест', '<p>Для&nbsp;веб-теста я&nbsp;собрала интерактивный прототип. На&nbsp;сессиях увидели, что авторам непривычно искать статистику во&nbsp;вкладках по&nbsp;форматам. Для&nbsp;запуска команда предусмотрела онбординг и&nbsp;пояснения к&nbsp;метрикам</p><p>В&nbsp;немодерируемом тесте администраторы сообществ с&nbsp;трудом находили вкладки за&nbsp;краем экрана и&nbsp;путали календарь внизу с&nbsp;переключателем «по&nbsp;дням»</p><p>После&nbsp;теста я&nbsp;перенесла общий календарь наверх и&nbsp;добавила прокрутку ряда при&nbsp;выборе вкладки, чтобы показать соседние разделы</p>' + statPeriodComparison],
      ['Что получилось', '<dl class="cm__dl"><dt>Релиз</dt><dd>Единая статистика вышла на&nbsp;вебе в&nbsp;декабре&nbsp;2024&nbsp;года, в&nbsp;приложении&nbsp;— через&nbsp;два месяца</dd><dt>Переиспользование</dt><dd>Компоненты библиотеки использовали в&nbsp;кабинете автора VK Видео и&nbsp;на&nbsp;страницах монетизации</dd><dt>Пресс-релиз</dt><dd><a href="https://vk.com/press/authors-data-new">Анонс ВКонтакте&nbsp;↗</a></dd></dl>'],
      ['Что сделала&nbsp;бы иначе', '<p>С&nbsp;самого начала проверяла&nbsp;бы ключевые решения на&nbsp;обеих платформах и&nbsp;заранее договорилась&nbsp;бы о&nbsp;метриках после&nbsp;запуска.</p>']
    ]
  },
  'case-path': {
    h: 'Как помочь новому автору <em>не&nbsp;бросить сообщество</em>',
    meta: ['WEB', 'Mobile'],
    img: 'assets/case2-cover.webp',
    sections: [
      ['Коротко', caseCards([
        ['Задача', 'Подготовить сообщество для&nbsp;попадания в&nbsp;рекомендации'],
        ['Мой вклад', 'Сократила создание сообщества до&nbsp;одного экрана и&nbsp;спроектировала два сценария онбординга для&nbsp;iOS, Android и&nbsp;WEB'],
        ['Результат', 'В&nbsp;21‑дневном A/B‑тесте пошаговых подсказок полностью оформленных сообществ стало примерно на&nbsp;16&nbsp;% больше на&nbsp;Android'],
      ])],
      ['Точка входа в&nbsp;создание сообщества', `
        <p>Задачей было точнее измерить конверсию в&nbsp;создание сообщества и&nbsp;сделать кнопку «+» понятнее. В&nbsp;исследовании больше половины участников не&nbsp;понимали, что «+» создаёт сообщество. Некоторые нажимали на&nbsp;него из&nbsp;любопытства, и&nbsp;такие нажатия искажали оценку конверсии</p>
        <div class="stat-row mediawall-preview-row onboarding-test-panels" role="group" aria-label="Тест на понимание точки входа">
          ${caseMediaWindow('Тест 10&nbsp;секунд', '<img src="assets/cases/onboarding/entry-ten-second-body.png" alt="Три варианта кнопки создания сообщества" loading="lazy">', 'research')}
          ${caseMediaWindow('Представьте, что&nbsp;произойдёт…', '<img src="assets/cases/onboarding/entry-expectation-body.png" alt="Экран сообщества из задания на понимание кнопки" loading="lazy">', 'research')}
        </div>
        <p>Я&nbsp;провела немодерируемое исследование трёх вариантов кнопки. Подпись «Создать&nbsp;сообщество» оказалась самой заметной и&nbsp;понятной. Но&nbsp;мы&nbsp;остановились на&nbsp;кнопке «Создать»: разница в&nbsp;результатах была небольшой, а&nbsp;вариант с&nbsp;подписью «Создать&nbsp;сообщество» обходился дороже в&nbsp;разработке</p>
        ${caseMediaWindow('На&nbsp;кнопку «Создать&nbsp;сообщество» пришлось 2&nbsp;% первых кликов', `
          <div class="onboarding-first-click">
            <div>
              <p><strong>Вопрос</strong><br>Перед вами экран раздела «Сообщества». Представьте, что&nbsp;вы&nbsp;хотите открыть раздел ваших подписок на&nbsp;сообщества. Куда&nbsp;бы&nbsp;вы&nbsp;нажали?</p>
              <p><strong>Выборка</strong><br>226&nbsp;респондентов</p>
            </div>
            <img src="assets/cases/onboarding/entry-first-click.png" alt="Распределение первых кликов на экране раздела «Сообщества»" width="329" height="460" loading="lazy">
          </div>`, 'case-illustration')}
        <p>Для&nbsp;iOS и&nbsp;Android мы&nbsp;учли расположение раздела «Сообщества». Если&nbsp;он&nbsp;есть в&nbsp;таб-баре, показываем «+». Если&nbsp;раздела нет, показываем текстовую кнопку «Создать». Мы&nbsp;исходили из&nbsp;того, что&nbsp;те, кто&nbsp;часто заходит в&nbsp;«Сообщества», понимают значение «+»</p>`
        + onboardingScreens([
          ['entry-tab', '«+» в&nbsp;разделе на&nbsp;нижней панели'],
          ['entry-create', '«Создать», когда раздела нет на&nbsp;панели'],
        ])],
      ['Создание сообщества', '<p>Чтобы&nbsp;создать сообщество, автор сначала выбирал его&nbsp;цель, затем на&nbsp;отдельных шагах указывал название и&nbsp;приватность и&nbsp;искал тематику в&nbsp;длинном списке. Я&nbsp;перенесла название и&nbsp;выбор тематики в&nbsp;одну форму создания сообщества и&nbsp;добавила поиск по&nbsp;темам.</p><p>Вместо&nbsp;отдельного экрана выбора цели я&nbsp;добавила в&nbsp;форму переключатель «Бизнес‑инструменты». Он&nbsp;включал преднастройки для&nbsp;бизнес‑сообществ</p>' + onboardingScreens([
        ['creation-form', 'Форма создания с&nbsp;бизнес-инструментами'],
        ['topic-search', 'Поиск по&nbsp;тематикам'],
      ])],
      ['Оформление сообщества', '<p>Я&nbsp;проверяла, смогут&nbsp;ли подсказки в&nbsp;самом сообществе заменить дополнительные экраны оформления. Для&nbsp;этого добавила контекстный онбординг и&nbsp;дополнительно обновила страницу загрузки обложки</p>' + onboardingScreens([
        ['context-hints', 'Подсказки на&nbsp;странице сообщества'],
        ['cover-upload', 'Загрузка обложки'],
      ]) + '<p>В&nbsp;тесте без&nbsp;экранов оформления авторы реже заполняли описание и&nbsp;контакты и&nbsp;приглашали друзей. Подсказки не&nbsp;компенсировали это снижение, поэтому&nbsp;мы&nbsp;сохранили экраны оформления и&nbsp;добавили к&nbsp;ним подсказки.</p>' + onboardingScreens([
        ['setup-avatar', 'Установка аватара'],
        ['setup-description', 'Добавление описания'],
      ])],
      ['Первые шаги автора', '<p>Аналитика показывала, что&nbsp;отток был особенно высоким в&nbsp;первые 120&nbsp;дней ведения сообщества. Отсутствие роста подписчиков сильнее демотивировало авторов, чем&nbsp;отписки. При&nbsp;этом в&nbsp;рекомендации попадали только оформленные и&nbsp;активные сообщества: с&nbsp;аватаркой, обложкой, описанием и&nbsp;регулярными публикациями.</p><p>Я&nbsp;предложила показывать путь к&nbsp;этим условиям по&nbsp;шагам: оформить сообщество, опубликовать первые посты, набрать подписчиков, затем публиковать регулярно. Следующий шаг открывался после&nbsp;выполнения предыдущего, чтобы&nbsp;автор сосредоточился на&nbsp;задаче, важной на&nbsp;текущем этапе развития сообщества</p>' + onboardingScreens([
        ['step-setup', 'Оформить сообщество'],
        ['step-posts', 'Опубликовать пять постов'],
        ['step-followers', 'Набрать десять подписчиков'],
        ['step-regular', 'Публиковать регулярно'],
      ])],
      ['Что получилось', caseCards([
        ['Упростила создание', 'Заменила несколько обязательных экранов одной формой создания сообщества'],
        ['Увеличила число оформленных сообществ', 'На&nbsp;Android в&nbsp;21‑дневном A/B‑тесте пошагового онбординга их&nbsp;стало примерно на&nbsp;16&nbsp;% больше'],
        ['Авторы чаще публиковали', 'В&nbsp;21‑дневном A/B‑тесте доля авторов, опубликовавших не&nbsp;меньше пяти постов, выросла примерно на&nbsp;10&nbsp;% на&nbsp;iOS и&nbsp;Android'],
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
        ['Задача', 'Проверить, как оформление карусели влияет на&nbsp;подписки и&nbsp;переходы в&nbsp;сообщества'],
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
    "h": "Уведомления от&nbsp;сообществ ВКонтакте",
    "meta": ["WEB", "Mobile"],
    "lead": "В&nbsp;VK Спорт болельщик мог подписаться на&nbsp;новые посты сообщества. Если он&nbsp;следил только за&nbsp;футболом, ему&nbsp;всё равно приходили уведомления и&nbsp;о&nbsp;других видах спорта",
    "sections": [
      ['Коротко', caseCards([
        ['Задача', 'Дать людям возможность получать уведомления по&nbsp;интересующим темам и&nbsp;форматам'],
        ['Моя роль', 'Спроектировала выбор видов спорта для&nbsp;болельщиков и&nbsp;настройку уведомлений по&nbsp;форматам для&nbsp;читателей сообществ'],
        ['Результат', 'Защитила дизайн обоих сценариев. Решение для&nbsp;VK Спорт одобрили'],
      ])],
      [
        "VK Спорт&nbsp;— выбор видов спорта",
        "<p>В&nbsp;декабре 2024&nbsp;года команда VK Спорт предложила подписку по&nbsp;видам спорта. В&nbsp;моём варианте болельщик мог выбрать футбол, добавить другие виды спорта или&nbsp;оставить уведомления обо&nbsp;всех постах</p><p>Я&nbsp;проработала три момента, когда можно предложить эту настройку: после&nbsp;подписки на&nbsp;сообщество, реакции на&nbsp;публикацию или&nbsp;повторного посещения</p>"
      ],
      [
        "Что стало понятно на встрече эмпатии",
        "<p>Я&nbsp;участвовала во&nbsp;встрече эмпатии, фиксировала наблюдения и&nbsp;собрала выводы по&nbsp;четырём участникам. Некоторым было важно получать уведомления только о&nbsp;новых видео или&nbsp;клипах автора. Часть участников искала настройку в&nbsp;меню «Ещё», а&nbsp;после&nbsp;сохранения нескольким не&nbsp;хватало подтверждения, что уведомления включились</p>"
      ],
      [
        "Сообщества&nbsp;— выбор форматов контента",
        "<p>Я&nbsp;изучила, как устроены похожие предложения в&nbsp;ленте, видео и&nbsp;клипах, и&nbsp;спроектировала настройку подписки по&nbsp;форматам контента. Проработала включение уведомлений со&nbsp;страницы сообщества, варианты входа из&nbsp;других разделов ВКонтакте и&nbsp;отображение уведомлений в&nbsp;колокольчике</p>"
      ],
      [
        "Мобильный прототип",
        "<p>Уведомления о&nbsp;новом контенте можно включить со&nbsp;страницы сообщества ещё до&nbsp;подписки на&nbsp;него. После&nbsp;нажатия на&nbsp;колокольчик появляется подтверждение «Уведомления о&nbsp;новом контенте включены»</p>"
      ],
      ['Что получилось', caseCards([
        ['Подписка по&nbsp;форматам', 'Сценарии и&nbsp;макеты прошли продуктовую и&nbsp;дизайн-защиту. Задача на&nbsp;паузе до&nbsp;решения по&nbsp;продуктовой части'],
        ['VK Спорт', 'Я&nbsp;защитила и&nbsp;финализировала макеты. Следующий шаг&nbsp;— определить аудиторию и&nbsp;способ показа настройки'],
      ])]
    ]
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
  ['case-notifications', 'Уведомления от&nbsp;сообществ ВКонтакте', 'Уведомления от&nbsp;сообщества'],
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
  const caseLink = ([key, title, webTitle = title], label, direction) => {
    const text = `<span>${label}</span>`;
    const name = `<strong>${textOnlyNavigation ? webTitle : title}</strong>`;
    if (textOnlyNavigation) {
      const arrow = `<span class="cm__next-arrow" aria-hidden="true"></span>`;
      return `<a class="cm__next-${direction}" href="#${key}"><div class="cm__next-copy">${text}${name}</div>${arrow}</a>`;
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
  const placeholder = (windows || onboardingLayout) && id !== 'case-stat';
  const coverSource = placeholder ? c.img || 'assets/case-placeholder.svg' : sky ? 'test/sky-case/imgImage.png' : c.img;
  const mediawallCoverSize = id === 'case-mediawall' && coverSource === c.img ? ' width="2800" height="1636"' : '';
  const coverImage = coverSource ? `<img src="${coverSource}"${mediawallCoverSize} alt="${id === 'case-mediawall' ? 'Профиль ВКонтакте и сетка публикаций' : ''}">` : '';
  const cover = figmaStatistics ? c.cover : featureLayout ? caseMediaWindow('', coverImage, 'mediawall-cover') :
    windows && coverImage ? caseMediaWindow('', coverImage, 'case-cover') :
    coverSource ? `<img class="cm__img" src="${coverSource}" alt="">` : '';
  const illustrationTitles = {
    'case-car': { 'Что проверяли': 'Варианты карусели' },
    'case-notifications': { 'VK Спорт&nbsp;— выбор видов спорта': 'Выбор видов спорта', 'Мобильный прототип': 'Подтверждение включения уведомлений' },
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
  modal.classList.toggle('case-modal--paper', paper);
  modal.classList.toggle('case-modal--reader', reader);
  modal.classList.toggle('case-modal--sky', sky);
  if (creamStudy) modal.dataset.creamStudy = theme === 'window' ? 'navy' : theme;
  else delete modal.dataset.creamStudy;
  modal.classList.toggle('case-modal--windows', windows);
  body.innerHTML = `<nav class="cm__nav" aria-label="Разделы кейса">${[paper || statisticsLayout ? 'Обзор' : 'Начало', ...secs.map(s => s[0])].map((t, i) => `<a href="#" data-i="${i}" aria-label="${t.replace(/&nbsp;/g, ' ')}"><span>${t}</span></a>`).join('')}</nav>
    <section class="cm__sec" data-i="0"><h2 class="cm__h" id="modal-h">${c.h}</h2>
      <div class="cm__meta">${meta.map(m => `<span class="chip">${m}</span>`).join('')}</div>
      ${paper || windows || statisticsLayout ? cover + lead : lead + cover}</section>
    ${secs.map((s, i) => `<section class="cm__sec${s[0] === 'Что получилось' ? ' cm__sec--results' : ''}" data-i="${i + 1}"><h3 class="cm__h3">${s[0]}</h3>${s[1].replace(/(<dt>.*?<\/dd>)/g, '<div>$1</div>')}</section>`).join('')}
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
