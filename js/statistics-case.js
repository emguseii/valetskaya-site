/* Локальная примерка по фрейму Figma 581:9217. */
const statisticsAsset = 'assets/cases/statistics/figma/';
const statisticsPrototype = 'https://valetskaya.ru/statistics/';

customElements.define('stat-prototype-device', class extends HTMLElement {
  connectedCallback() {
    this.resizeObserver = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      if (width > 0) this.style.setProperty('--prototype-scale', width / 375);
    });
    this.resizeObserver.observe(this);
  }

  disconnectedCallback() {
    this.resizeObserver.disconnect();
  }
});

function statisticsImage(file, alt = '') {
  return `<img src="${statisticsAsset}${file}" alt="${alt}" loading="lazy">`;
}

function statisticsWindow(title, content, variant, buttons = true) {
  return `<figure class="stat-window stat-window--${variant}">
    <figcaption>${buttons ? statisticsImage('window-buttons.svg') : ''}${title}</figcaption>
    <div class="stat-window__body">${content}</div>
  </figure>`;
}

function statisticsScreen(title, file, variant) {
  return statisticsWindow(title, statisticsImage(file, title), variant, variant !== 'archive');
}

const statisticsCase = {
  h: 'Статистика ВКонтакте',
  meta: ['WEB', 'Mobile'],
  cover: `<figure class="stat-window stat-window--cover">${statisticsImage('cover-figma.png', 'Статистика сообществ на WEB и в приложении')}</figure>`,
  sections: [
    ['Коротко', caseCards([
      ['Задача', 'Объединить восемь отдельных кабинетов статистики сообществ'],
      ['Моя роль', 'Спроектировала десять разделов для&nbsp;WEB и&nbsp;мобильную версию'],
      ['Результат', 'Единая статистика вышла на&nbsp;WEB и&nbsp;в&nbsp;приложении ВКонтакте'],
    ]) + `<div class="stat-row stat-row--summary">
      ${statisticsWindow('Было', `<div class="stat-window__crop">${statisticsImage('summary-before.png', 'Статистика до редизайна')}</div>`, 'summary-before')}
      ${statisticsScreen('Стало', 'summary-after.png', 'summary-after')}
    </div>`],
    ['Зачем объединять кабинеты', `<p>Чтобы оценить результаты сообщества, авторам приходилось переключаться между кабинетами. Для&nbsp;клипов, видео и&nbsp;других форматов различались графики, навигация и&nbsp;названия метрик. В&nbsp;приложении часть данных была недоступна</p>
    <div class="stat-row stat-row--archive">
      ${statisticsScreen('Сообщество', 'community.png', 'archive')}
      ${statisticsScreen('Музыка', 'music.png', 'archive')}
      ${statisticsScreen('VK Admin', 'vk-admin.png', 'archive')}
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
    <div class="stat-row stat-row--app">
      ${statisticsScreen('Было', 'app-before.png', 'phone')}
      ${statisticsWindow('Стало', `<div class="stat-window__phone">${statisticsImage('app-after-base.png')}${statisticsImage('app-after.png', 'Статистика в приложении после редизайна')}</div>`, 'phone')}
    </div>`],
    ['Библиотека компонентов', `<p>Я&nbsp;собрала графики, таблицы и&nbsp;шаблоны страниц в&nbsp;библиотеку для&nbsp;WEB и&nbsp;приложения. Добавила правила применения и&nbsp;примеры. Смежные команды могут добавлять свои метрики в&nbsp;готовую структуру</p>
    ${statisticsScreen('Графики, фильтры и&nbsp;таблицы', 'library-overview.png', 'library')}`],
    ['Что показали тесты', `<p>Для&nbsp;теста WEB-версии я&nbsp;собрала интерактивный прототип. На&nbsp;сессиях выяснилось, что авторам непривычно искать статистику во&nbsp;вкладках по&nbsp;форматам. К&nbsp;запуску мы&nbsp;предусмотрели онбординг и&nbsp;пояснения к&nbsp;метрикам</p>
    <p>В&nbsp;немодерируемых тестах мобильной версии мы&nbsp;проверили, как авторы меняют период и&nbsp;переключаются между форматами</p>
    ${statisticsWindow('Тест первого клика', `<p class="stat-test-question">Вы&nbsp;хотите посмотреть, какие охваты были в&nbsp;начале октября.<br>Куда&nbsp;бы вы&nbsp;нажали, чтобы это&nbsp;сделать?</p><div class="stat-test-image">${statisticsImage('first-click-figma.png', 'Карта первых кликов')}</div>
      <ul class="stat-test-labels"><li>Необрезанный таб</li><li>Новички с&nbsp;НТ</li><li>Старый с&nbsp;ОТ</li></ul>`, 'first-click')}
    <p class="stat-copy-break">Календарь был закреплён внизу экрана, но&nbsp;участники <mark>путали его с&nbsp;переключателем «По&nbsp;дням»</mark> над&nbsp;графиком. После теста я&nbsp;перенесла календарь под&nbsp;заголовок «Статистика», чтобы показать, что выбранный период относится ко&nbsp;всему разделу</p>
    <div class="stat-row stat-row--ux">
      ${statisticsScreen('До&nbsp;теста', 'ux-before.png', 'phone')}
      ${statisticsScreen('После теста', 'ux-after.png', 'phone')}
      ${statisticsImage('arrow-before.png')}
      ${statisticsImage('arrow-after.png')}
    </div>
    <p class="stat-copy-break">Администраторы также пропускали вкладки за&nbsp;краем экрана. Я&nbsp;<mark>добавила прокрутку ряда при&nbsp;выборе вкладки</mark>, чтобы была видна часть следующего раздела. Попробуй нажать «Клипы» или&nbsp;«Видео» в&nbsp;прототипе</p>
    ${statisticsWindow('Прототип', `<stat-prototype-device class="stat-prototype-device">
        <iframe src="statistics/?v=section-graphs-dec05" title="Интерактивный прототип статистики" loading="lazy"></iframe>
      </stat-prototype-device>
      <div class="stat-prototype-links">
        ${statisticsImage('qr-lime-clear.png', 'QR-код прототипа')}
        <div>
          <a class="stat-prototype-open" href="${statisticsPrototype}" target="_blank" rel="noopener">Открыть прототип отдельно ↗</a>
          <span>Или отсканируйте QR-код, чтобы посмотреть с&nbsp;телефона</span>
        </div>
      </div>`, 'prototype')}`],
    ['Что получилось', caseCards([
      ['Релиз', 'На&nbsp;WEB статистика вышла в&nbsp;декабре 2024&nbsp;года, в&nbsp;приложении&nbsp;— через два&nbsp;месяца. Спустя год адаптированную статистику выпустили для&nbsp;профилей'],
      ['Масштабирование', 'Компоненты библиотеки использовали в&nbsp;кабинете автора VK&nbsp;Видео и&nbsp;на&nbsp;страницах монетизации'],
      ['Пресс-релиз', '<a href="https://vk.com/press/authors-data-new" target="_blank" rel="noopener">Анонс VK ↗</a>'],
    ])],
    ['Что сделала&nbsp;бы иначе', '<p>Проверяла&nbsp;бы ключевые сценарии сразу на&nbsp;WEB и&nbsp;в&nbsp;приложении, чтобы раньше увидеть, где нужны разные решения. До&nbsp;релиза договорилась&nbsp;бы с&nbsp;продактом, какие метрики отслеживать и&nbsp;когда начать вторую итерацию после сбора данных и&nbsp;обратной связи</p>'],
  ],
};
