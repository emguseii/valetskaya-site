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

function statisticsScreen(title, file, variant) {
  return caseMediaWindow(title, statisticsImage(file, title), variant, variant !== 'archive');
}

const statisticsScreens = `<div class="stat-row stat-row--screens" aria-label="Три экрана мобильной статистики">
  ${[['Контент', 'screen-content.png'], ['Статистика поста', 'screen-post.png'], ['Список донов', 'screen-donations.png']]
    .map(([title, file]) => statisticsScreen(title, file, 'screen')).join('')}
</div>`;

const statisticsCase = {
  h: 'Статистика ВКонтакте',
  meta: ['WEB', 'Mobile'],
  cover: caseMediaWindow('', statisticsImage('cover-window.png', 'Коллаж статистики сообществ ВКонтакте на&nbsp;WEB и&nbsp;в&nbsp;приложении'), 'cover'),
  sections: [
    ['Коротко', caseCards([
      ['Проблема', 'Авторам приходилось переключаться между восемью кабинетами, чтобы оценить результаты сообщества'],
      ['Моя роль', 'Спроектировала десять разделов для&nbsp;WEB и&nbsp;мобильную версию'],
      ['Результат', 'Единая статистика вышла на&nbsp;WEB и&nbsp;в&nbsp;приложении ВКонтакте'],
    ]) + `<div class="stat-row stat-row--summary">
      ${caseMediaWindow('Было', `<div class="stat-window__crop">${statisticsImage('summary-before.png', 'Статистика до&nbsp;редизайна')}</div>`, 'summary-before')}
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
      ${caseMediaWindow('Стало', `<div class="stat-window__phone">${statisticsImage('app-after-base.png')}${statisticsImage('app-after.png', 'Статистика в&nbsp;приложении после редизайна')}</div>`, 'phone')}
    </div>`],
    ['Библиотека компонентов', `<p>Я&nbsp;собрала графики, таблицы и&nbsp;шаблоны страниц в&nbsp;библиотеку для&nbsp;WEB и&nbsp;приложения. Добавила правила применения и&nbsp;примеры. Смежные команды могут добавлять свои метрики в&nbsp;готовую структуру</p>
    ${statisticsScreen('Графики, фильтры и&nbsp;таблицы', 'library-overview.png', 'library')}`],
    ['Что показали тесты', `<p>Для&nbsp;теста WEB-версии я&nbsp;собрала интерактивный прототип. На&nbsp;сессиях выяснилось, что&nbsp;авторам непривычно искать статистику во&nbsp;вкладках по&nbsp;форматам. К&nbsp;запуску мы&nbsp;предусмотрели онбординг и&nbsp;пояснения к&nbsp;метрикам.<br>В&nbsp;немодерируемых тестах мобильной версии мы&nbsp;проверили, как&nbsp;авторы меняют период и&nbsp;переключаются между форматами</p>
    ${caseMediaWindow('Тест первого клика', `<p class="stat-test-question">Вы&nbsp;хотите посмотреть, какие охваты были в&nbsp;начале октября.<br>Куда&nbsp;бы вы&nbsp;нажали, чтобы это&nbsp;сделать?</p><div class="stat-test-image">${statisticsImage('first-click-figma.png', 'Карта первых кликов')}</div>
      <ul class="stat-test-labels"><li>Необрезанный таб</li><li>Новички с&nbsp;НТ</li><li>Старый с&nbsp;ОТ</li></ul>`, 'first-click')}
    <p class="stat-copy-break">Календарь был закреплён внизу экрана, но&nbsp;участники <mark>путали его&nbsp;с&nbsp;переключателем «По&nbsp;дням»</mark> над&nbsp;графиком. После теста я&nbsp;перенесла календарь под&nbsp;заголовок «Статистика», чтобы показать, что&nbsp;выбранный период относится ко&nbsp;всему разделу</p>
    <div class="stat-row stat-row--ux">
      ${statisticsScreen('До&nbsp;теста', 'ux-before.png', 'phone')}
      ${statisticsScreen('После теста', 'ux-after.png', 'phone')}
      ${statisticsImage('arrow-before.png')}
      ${statisticsImage('arrow-after.png')}
    </div>
    <p class="stat-copy-break">Администраторы также пропускали вкладки за&nbsp;краем экрана. Я&nbsp;<mark>добавила прокрутку ряда при&nbsp;выборе вкладки</mark>, чтобы была видна часть следующего раздела. Попробуйте нажать «Клипы» или&nbsp;«Видео» в&nbsp;прототипе</p>
    ${caseMediaWindow('Прототип', `<stat-prototype-device class="stat-prototype-device">
        <iframe src="test/statistics-mobile/index.html?v=embed-index-dec06" title="Интерактивный прототип статистики" loading="lazy"></iframe>
      </stat-prototype-device>
      <div class="stat-prototype-links">
        ${statisticsImage('qr-lime-clear.png', 'QR-код прототипа')}
        <div>
          <a class="stat-prototype-open" href="${statisticsPrototype}" target="_blank" rel="noopener">Открыть прототип отдельно ↗</a>
          <span>Или&nbsp;отсканируйте QR-код, чтобы посмотреть с&nbsp;телефона</span>
        </div>
      </div>`, 'prototype')}
    ${statisticsScreens}`],
    ['Что получилось', caseCards([
      ['Релиз', 'На&nbsp;WEB статистика вышла в&nbsp;декабре 2024&nbsp;года, в&nbsp;приложении&nbsp;— через два&nbsp;месяца. Спустя год адаптированную статистику выпустили для&nbsp;профилей'],
      ['Масштабирование', 'Компоненты библиотеки использовали в&nbsp;кабинете автора VK&nbsp;Видео и&nbsp;на&nbsp;страницах монетизации'],
      ['Пресс-релиз', '<a href="https://vk.com/press/authors-data-new" target="_blank" rel="noopener">Анонс VK ↗</a>'],
    ])],
    ['Что сделала&nbsp;бы иначе', '<p>Договорилась&nbsp;бы с&nbsp;продактом до&nbsp;релиза, какие метрики мы&nbsp;будем отслеживать и&nbsp;когда начнём вторую итерацию после сбора данных и&nbsp;обратной связи. Так доработки не&nbsp;потеряются, а&nbsp;деградационная версия не&nbsp;останется основной из-за нехватки ресурсов</p>'],
  ],
};
