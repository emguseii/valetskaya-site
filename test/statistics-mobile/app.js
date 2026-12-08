document.addEventListener('keydown', event => {
  if (event.key === 'Tab') document.documentElement.dataset.keyboardFocus = '';
}, true);
document.addEventListener('pointerdown', () => {
  delete document.documentElement.dataset.keyboardFocus;
}, true);

(() => {
  const { tables, audience, audienceCityDetails, audienceCommunities, labels, chartHints, parseMetric, compareRows } = Statistics;
  const sectionTabs = {
    community: ['Сообщество', [['overview', 'Общее'], ['audience', 'Аудитория'], ['posts', 'Контент']]],
    stories: ['Истории', [['overview', 'Общее'], ['audience', 'Аудитория'], ['stories', 'Активные'], ['archive', 'Архивные'], ['moments', 'Моменты']]],
    clips: ['Клипы', [['overview', 'Общее'], ['audience', 'Аудитория'], ['clips', 'Контент']]],
    videos: ['Видео', [['overview', 'Общее'], ['audience', 'Аудитория'], ['videos', 'Контент']]],
    music: ['Музыка', [['overview', 'Общее'], ['audience', 'Аудитория'], ['tracks', 'Треки'], ['albums', 'Альбомы']]],
    widgets: ['Виджеты и приложения', [['overview', 'Общее']]],
    donut: ['VK Donut', [['overview', 'Общее'], ['support', 'Регулярная поддержка'], ['donors', 'Доны']]]
  };
  const calendar = StatisticsCalendar;
  const overview = {
    community: [
      ['105,3К', '+36%', 'Охват'],
      ['457,4К', '+10%', 'Просмотры'],
      ['1,3К', '+7%', 'Подписчики'],
      ['67', '−23%', 'Подписки на уведомления', 'Подписки на пуши'],
      ['5,4К', '+7%', 'Лайки'],
      ['43', '−23%', 'Комментарии'],
      ['832', '+2%', 'Поделились'],
      ['10', '+2%', 'Переходы по кнопке действия', 'Клики по кнопке']
    ],
    ...Statistics.overview
  };
  const graphTitles = {
    community: [
      'Охват постов', 'Охват контента и просмотры', 'Количество подписчиков',
      'Подписки и отписки', 'Уникальные посетители и просмотры сообщества',
      'Взаимодействия', 'Подписки на уведомления', 'Нажатия на кнопку действия',
      'Сообщения и отправители', 'Переходы по ссылкам в информации о сообществе'
    ],
    stories: ['Охват и просмотры', 'Взаимодействия'], clips: ['Охват и просмотры', 'Средний досмотр', 'Взаимодействия'],
    videos: ['Охват и просмотры', 'Взаимодействия'], music: ['Слушатели', 'Взаимодействия'],
    widgets: ['Переходы'], donut: ['Платежи', 'Выведено', 'Ожидают вывода']
  };
  const graphHeadingTabs = {
    community: {
      1: ['Охват контента', 'Просмотры'],
      5: ['Лайки', 'Комментарии', 'Поделились', 'Скрыли'],
      8: ['Сообщения', 'Отправители']
    },
    stories: { 0: ['Охват', 'Просмотры'] },
    widgets: { 0: ['Переходы', 'Охват'] }
  };
  const contentTypes = ['Весь контент', 'Посты', 'Истории', 'Клипы', 'Видео', 'Музыка'];
  const metricTargets = {
    community: [0,1,2,6,5,5,5,7], stories: [0,0,1,1,1,1,1], clips: [0,0,1,2,2,2,2],
    videos: [0,0,1,1,1,1], music: [0,0,1,1], donut: [0,1,2]
  };
  const sortMetrics = {
    posts: ['date','reach','views','likes','shares','comments','saves'],
    stories: ['date','reach','likes','messages','views','comments'], archive: ['date','reach','likes','messages','views','comments'],
    moments: ['date','views','reach','likes','messages','comments'],
    clips: ['date','views','likes','comments'], videos: ['date','reach','views','likes','comments'],
    tracks: ['date','listeners','adds'], albums: ['date','listeners','adds'], donors: ['total']
  };
  const iconPaths = {
    back: '<path d="m15 19-7-7 7-7"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    descending: '<path d="M12 4v15m-5-5 5 5 5-5"/>',
    ascending: '<path d="M12 19V4m-5 5 5-5 5 5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    close: '<path d="m7 7 10 10M17 7 7 17"/>',
    check: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="m7.5 12 3 3 6-6" stroke="white"/>',
    reach: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    views: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
    likes: '<path d="M20 5.5a4.5 4.5 0 0 0-6.4 0L12 7l-1.6-1.5A4.5 4.5 0 0 0 4 12l8 7.5 8-7.5a4.5 4.5 0 0 0 0-6.5Z"/>',
    comments: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
    shares: '<path d="m14 4 6 6-6 6v-4c-4 0-7 2-10 6 0-7 4-10 10-10z"/>',
    saves: '<path d="M6 4h12v16l-6-4-6 4z"/>',
    music: '<path d="M9 18V6l10-2v12M9 18c0 3-6 4-6 1s6-4 6-1Zm10-2c0 3-6 4-6 1s6-4 6-1Z"/>',
    play: '<path d="m9 5 11 7-11 7z"/>',
    article: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8 9h8m-8 4h8m-8 4h4"/>'
  };
  const metricIcons = {
    reach: 'user_outline_16', views: 'view_outline_16', likes: 'like_outline_16', comments: 'comment_outline_16',
    messages: 'message_outline_16', shares: 'share_outline_16', saves: 'bookmark_outline_16',
    listeners: 'headphones_outline_16', adds: 'add_16', tick: 'check_outline_16'
  };
  function icon(name, size = 20) {
    if (name === 'filter-down') return '<img src="./icons/dropdown-12.svg" width="12" height="8" alt="">';
    const glyph = StatisticsGlyphs[metricIcons[name]];
    if (glyph) return glyph.replace('width="16" height="16"', `width="${size}" height="${size}"`);
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.reach}</svg>`;
  }

  Object.assign(labels, { total: 'Сумма платежей за период', messages: 'Сообщения' });
  const $ = id => document.getElementById(id);
  const elements = {
    top: $('sections'), sub: $('subsections'), content: $('content'), scroll: $('content-scroll'),
    dialog: $('modal'), modalContent: $('modal-content'), modalActions: $('modal-actions')
  };
  const selection = {};
  const viewScroll = new Map();
  const subScroll = new Map();
  const sorts = new Map();
  const graphs = new Map();
  const ageState = { hidden: new Set(), point: null };
  let genderPoint = null;
  let section = 'community';
  let tab = 'overview';
  let period = calendar.presetRange('week');
  let detail = null;
  let modal = null;
  let modalTrigger = null;
  let closing = false;
  let drag = null;

  const viewportKey = () => section + '/' + tab;
  const graphKey = () => detail?.id || viewportKey();
  const periodLabel = () => (period.name ? period.name + ': ' : '') + calendar.formatRange(period.start, period.end, !period.name);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const shortWords = new Set(('а и или но да в во к ко с со о об от до по из за на над под при про у без для через между не ни я ты он она мы вы их его её ей им нас нам вам вас наш ваш ваше ваши вашей мне тебе ему они это эти эта этот тем тот тех сам моё моя свою свой').split(' '));
  function typography(value) {
    return String(value ?? '').trim()
      .replace(/[а-яё]+ +(?=[а-яёa-z0-9«])/gi, match => shortWords.has(match.trim().toLowerCase()) ? match.trim() + '\u00a0' : match)
      .replace(/ +(?=(?:бы|же|ли)(?![а-яё])|[—–] +)/gi, '\u00a0')
      .replace(/(\d) +(?=(?:[₽%]|(?:окт|ноя|дек|янв|фев|мар|апр|май|июн|июл|авг|сен|дней|год|лет|час|г\.)))/gi, '$1\u00a0')
      .replace(/([А-ЯЁ]\.) *(?=[А-ЯЁ][а-яё])/g, '$1\u00a0');
  }
  const copy = value => esc(typography(value)).replaceAll('\u00a0', '&nbsp;');
  const formatted = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });
  const axisFontSize = 10;
  const axisMeasure = document.createElement('canvas').getContext('2d');
  if (axisMeasure) axisMeasure.font = `${axisFontSize}px ${getComputedStyle(elements.content).fontFamily}`;
  function amount(value) {
    if (value == null) return '—';
    if (value >= 1e6) return formatted.format(value / 1e6) + 'М';
    if (value >= 1e3) return formatted.format(value / 1e3) + 'К';
    return formatted.format(value);
  }

  function button(label, action, trailing = 'down') {
    return `<button class="plain-button" data-action="${action}">${copy(label)}${icon(trailing, 16)}</button>`;
  }
  function makeTabs(container, items, type) {
    container.innerHTML = items.map(([id, title]) =>
      `<button class="tab" id="${type}-${id}" role="tab" data-${type}="${id}" aria-controls="content">${copy(title)}</button>`
    ).join('');
  }
  function markTab(bar, id) {
    for (const button of bar.querySelectorAll('button')) {
      const current = button.id === id;
      button.setAttribute('aria-selected', String(current));
      button.tabIndex = current ? 0 : -1;
    }
  }
  function revealTab(button, { animate = true, direction = 0 } = {}) {
    const bar = button?.parentElement;
    if (!bar || bar.scrollWidth <= bar.clientWidth) return;
    const frame = bar.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    const margin = 12;
    const neighbor = (direction < 0 ? button.previousElementSibling : button.nextElementSibling)?.getBoundingClientRect();
    let desired = 0;
    if (neighbor) {
      const peek = Math.min(neighbor.width, 40);
      desired = direction < 0
        ? Math.min(-32, neighbor.right - peek - frame.left)
        : Math.max(direction > 0 ? 32 : 0, neighbor.left + peek - frame.right);
    }
    const minDelta = box.right - frame.right + margin;
    const maxDelta = box.left - frame.left - margin;
    const delta = Math.min(maxDelta, Math.max(minDelta, desired));
    const target = Math.max(0, Math.min(bar.scrollLeft + delta, bar.scrollWidth - bar.clientWidth));
    if (Math.abs(target - bar.scrollLeft) > .5) {
      bar.scrollTo({ left: target, behavior: animate && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' });
    }
  }

  function changeTab(nextSection, nextTab) {
    if (detail || modal || (section === nextSection && tab === nextTab)) return;
    const sectionChanged = section !== nextSection;
    const rail = sectionChanged ? elements.top : elements.sub;
    const previous = rail.querySelector('[aria-selected="true"]');
    viewScroll.set(viewportKey(), elements.scroll.scrollTop);
    if (sectionChanged) subScroll.set(section, elements.sub.scrollLeft);
    section = nextSection;
    tab = nextTab;
    selection[section] = tab;
    updateNavigation();
    render();
    elements.scroll.scrollTop = viewScroll.get(viewportKey()) || 0;
    const active = rail.querySelector('[aria-selected="true"]');
    revealTab(active, { direction: previous ? Math.sign(active.offsetLeft - previous.offsetLeft) : 0 });
    if (sectionChanged) revealTab($('tab-' + tab), { animate: false });
  }
  function updateNavigation() {
    const oldRail = elements.sub.dataset.group;
    $('back').hidden = !detail;
    elements.top.hidden = Boolean(detail);
    elements.sub.hidden = Boolean(detail) || sectionTabs[section][1].length < 2;
    $('page-title').textContent = detail ? (section === 'community' ? 'Пост' : sectionTabs[section][0]) : 'Статистика';
    $('period').innerHTML = copy(periodLabel()) + icon('down', 13);
    if (oldRail !== section) {
      makeTabs(elements.sub, sectionTabs[section][1], 'tab');
      elements.sub.dataset.group = section;
      elements.sub.scrollLeft = subScroll.get(section) || 0;
    }
    markTab(elements.top, 'section-' + section);
    markTab(elements.sub, 'tab-' + tab);
    const label = detail ? 'page-title' : elements.sub.hidden ? 'section-' + section : 'tab-' + tab;
    elements.content.setAttribute('aria-labelledby', label);
  }

  function summary(cards = []) {
    if (!cards.length) return '';
    return `<div class="summary">${cards.map(([value, change, label, shortLabel = label], index) =>
      `<button class="metric-card" data-action="metric:${index}">
        <span class="metric-value">${copy(value)}</span><span class="change ${String(change).startsWith('−') ? 'negative' : ''}">${copy(change)}</span>
        <span class="metric-label">${copy(shortLabel)}</span>
      </button>`).join('')}</div>`;
  }

  // Mobile Kit, «Порядок появления цветов 2.0».
  const graphPalette = ['#2688eb', '#e03fab', '#ffa000', '#4bb34b', '#792ec0', '#ff3347'];
  const genderValues = [['Мужчины', '33%', graphPalette[0]], ['Женщины', '38%', graphPalette[1]], ['Не указан', '29%', '#a3adb8']];
  const reachSeries = [
    { label: 'Полный охват', values: [125, 163, 254, 214, 139, 113, 104] },
    { label: 'Охват подписчиков', values: [11, 42, 59, 62, 54, 60, 75] },
    { label: 'Виральный охват', values: [76, 80, 107, 120, 90, 75, 96] },
    { label: 'Рекламный охват', values: [50, 35, 29, 28, 29, 33, 41] }
  ].map((line, index) => ({ ...line, color: graphPalette[index] }));
  const contentSeries = [
    ...reachSeries,
    { color: graphPalette[4], values: [38, 50, 51, 52, 48, 60, 75] },
    { color: graphPalette[5], values: [11, 6, 9, 21, 33, 37, 15] }
  ];
  const subscriberTrend = [17842500, 17842524, 17842499, 17842486, 17842512, 17842506, 17842473];
  const referenceWeight = reachSeries[0].values.reduce((sum, value) => sum + value, 0);
  const overviewMetrics = {
    community: [
      'Охват', ['Охват', 'Просмотры'], 0, 'Подписчики', 'Просмотры',
      ['Лайки', 'Комментарии', 'Поделились', 140], 'Подписки на уведомления',
      'Переходы по кнопке действия', [230, 180], 420
    ],
    stories: [['Охват', 'Просмотры'], 'Лайки'],
    clips: ['Просмотры', 'Средний досмотр', 'Комментарии'],
    videos: ['Просмотры', 'Лайки'],
    music: ['Слушатели', 'Поделились'],
    widgets: [[1780, 1320]],
    donut: ['Суммарный доход', 'Выведено', 'Ожидают вывода на сегодня'],
    support: [640, 530]
  };
  const units = ['По дням', 'По неделям', 'По месяцам'];
  const segments = ['Вся аудитория', 'Подписчики', 'Не подписчики'];
  function graphState(index) {
    const key = graphKey() + '/' + index;
    if (!graphs.has(key)) graphs.set(key, { unit: units[0], segment: segments[0], hidden: new Set(), point: null, heading: 0, headingScroll: 0 });
    return graphs.get(key);
  }

  function summaryMetric(label) {
    const normalize = value => String(value ?? '').replace(/\s+/g, ' ').trim();
    return parseMetric(overview[section]?.find(card => normalize(card[2]) === normalize(label))?.[0]);
  }

  function referenceTotal(index, line, state) {
    if (detail) {
      const metric = Object.keys(labels).find(key => labels[key] === line.label);
      return detail[metric] ?? 100;
    }

    const group = tab === 'support' ? 'support' : section;
    const configured = overviewMetrics[group][index];
    const selected = Array.isArray(configured) ? configured[state.heading] : configured;
    return summaryMetric(line.label) ?? (typeof selected === 'number' ? selected : summaryMetric(selected)) ?? 100;
  }

  function graphValues(index, line, state, unit) {
    const span = (Date.parse(period.end) - Date.parse(period.start)) / 86400000 + 1;
    const multiplier = (span === 1 ? .75 : span > 7 ? 1.15 : 1)
      * (state.segment === segments[1] ? .57 : state.segment === segments[2] ? .43 : 1);
    const total = unit === 'trend' ? 0 : referenceTotal(index, line, state);
    const source = span === 1 ? line.values.slice(-1) : line.values;
    const values = source.map(value => {
      if (unit === 'trend') return value;
      if (unit === 'percent') return Math.min(100, Math.round(total + (value / (referenceWeight / 7) - 1) * 13));
      return Math.round(value / referenceWeight * total * multiplier);
    });
    if (span === 1) return values;
    if (state.unit === units[1]) return [values.slice(0, 3), values.slice(3)].map(group => Math.round(group.reduce((sum, item) => sum + item, 0) / group.length));
    if (state.unit === units[2]) return [0, 2, 4].map(i => values[i]);
    return values;
  }

  function graphUnit(index) {
    if (detail) return detail.type === 'donors' ? 'currency' : 'count';
    if (section === 'community' && index === 2) return 'trend';
    if (section === 'clips' && index === 1) return 'percent';
    if (section === 'donut' && tab !== 'support') return 'currency';
    return 'count';
  }

  function graphScale(lines, unit) {
    if (unit === 'trend') return { min: 17842460, max: 17842560, ticks: [17842460, 17842480, 17842500, 17842520, 17842540, 17842560] };
    if (unit === 'percent') return { min: 0, max: 100, ticks: [0, 25, 50, 75, 100] };

    const highest = Math.max(5, ...lines.flat());
    const roughStep = highest / 5;
    const power = 10 ** Math.floor(Math.log10(roughStep));
    const ratio = roughStep / power;
    const step = Math.ceil([1, 2, 2.5, 5, 10].find(factor => factor >= ratio) * power);
    const count = Math.ceil(highest / step);
    return { min: 0, max: count * step, ticks: Array.from({ length: count + 1 }, (_, i) => i * step) };
  }

  function graphAmount(value, unit, axis = false) {
    if (unit === 'trend') return formatted.format(value);
    if (unit === 'percent') return formatted.format(value) + '%';
    if (unit === 'currency') return (axis ? amount(value) : formatted.format(value)) + '\u00a0₽';
    return amount(value);
  }

  function graphAxisLayout(tickLabels) {
    const textWidth = Math.ceil(Math.max(...tickLabels.map(label =>
      axisMeasure ? axisMeasure.measureText(label).width : label.length * 6
    )));
    const labelEnd = textWidth + 2;
    return { labelEnd, gridStart: labelEnd + 8, plotStart: labelEnd + 14 };
  }
  function graphSeries(index, title) {
    const two = ['Охват', 'Просмотры'];
    const titles = detail ? Object.keys(labels).filter(key => key !== 'date' && detail[key] != null).slice(0, 4).map(key => labels[key])
      : section === 'community' ? [
        null, contentTypes, ['Подписчики'], ['Подписки', 'Отписки'],
        ['Посетители', 'Просмотры'], contentTypes,
        ['Подписались', 'Отписались'], ['Нажатия'], [title], ['Переходы']
      ][index]
      : index === 0 && section === 'stories' ? [title]
      : index === 0 && ['clips','videos'].includes(section) ? two
      : title === 'Взаимодействия' ? (section === 'music' ? ['Поделились','Добавили себе'] : ['Лайки','Комментарии','Поделились'])
      : [title];
    const series = titles?.length ? titles.map((label, i) => ({ ...contentSeries[i], label })) : reachSeries;
    if (!detail && section === 'community' && index === 6) series[1].values = [72, 72, 72, 72, 72, 72, 72];
    return series;
  }

  function legendControl(label, color, action, checked) {
    return `<button class="legend-item" style="--series:${color}" data-action="${action}" role="checkbox" aria-checked="${checked}"><span class="swatch">${icon('tick', 16)}</span>${copy(label)}</button>`;
  }

  function chartLegend(series, index, state) {
    if (series.length === 1) {
      const [line] = series;
      return `<span class="legend-item legend-static" style="--series:${line.color}"><span class="swatch"></span>${copy(line.label)}</span>`;
    }
    return series.map((line, i) => legendControl(line.label, line.color, 'legend:' + index + ':' + i, !state.hidden.has(i))).join('');
  }

  function richTooltip(date, entries, x = null) {
    return `<div class="rich-tooltip ${x === null ? '' : 'rich-tooltip-compact'}" role="status"${x === null ? '' : ` style="--tip-left:${x}%"`}>
      <div class="tip-date">${copy(date)}</div><div class="tip-values">
      ${entries.map(([label, value, color, hidden], i) => `<div class="tip-value" data-tip-series="${i}"${hidden ? ' hidden' : ''}><span>${copy(label)}</span><strong style="--series:${color}">${copy(value)}</strong></div>`).join('')}
      </div></div>`;
  }

  function positionChartTooltip(area) {
    const tip = area.querySelector('.rich-tooltip');
    const marker = area.querySelector('[data-tooltip-anchor]');
    if (!tip || !marker) return;
    const bounds = area.getBoundingClientRect();
    const width = tip.getBoundingClientRect().width;
    const anchor = marker.getBoundingClientRect().left - bounds.left;
    const gap = 6;
    const right = anchor + gap;
    const left = anchor - gap - width;
    const preferred = right + width <= bounds.width ? right : left >= 0 ? left : anchor - width / 2;
    tip.style.left = Math.max(0, Math.min(preferred, bounds.width - width)) + 'px';
  }

  function positionChartTooltips() {
    elements.content.querySelectorAll('.chart-area:has([data-tooltip-anchor])').forEach(positionChartTooltip);
    const genderChart = elements.content.querySelector('[data-gender-chart]');
    if (genderChart) positionGenderTooltip(genderChart);
    const counterTip = elements.content.querySelector('.counter-tip:not([hidden])');
    if (counterTip) positionCounterTip(counterTip);
  }

  function positionCounterTip(tip) {
    const counter = tip.parentElement;
    const trigger = counter.querySelector('.icon-button').getBoundingClientRect();
    const viewport = elements.scroll.getBoundingClientRect();
    const container = counter.getBoundingClientRect();
    const bounds = tip.getBoundingClientRect();
    const gap = 6;
    const below = viewport.bottom - trigger.bottom;
    const above = trigger.top - viewport.top;
    const placeAbove = below < bounds.height + gap && above > below;
    const top = placeAbove ? trigger.top - gap - bounds.height : trigger.bottom + gap;
    tip.toggleAttribute('data-above', placeAbove);
    tip.style.setProperty('--tip-top', top - container.top + 'px');
    tip.style.setProperty('--tip-anchor', (trigger.left + trigger.width / 2 - bounds.left) + 'px');
  }

  function genderTooltip() {
    return genderPoint === null ? '' : richTooltip(calendar.formatRange(period.start, period.end), [genderValues[genderPoint]], 50);
  }

  function positionGenderTooltip(chart) {
    const area = chart.parentElement;
    const tip = area.querySelector('.rich-tooltip');
    if (!tip) return;
    const plot = area.getBoundingClientRect();
    const ring = chart.getBoundingClientRect();
    const width = tip.getBoundingClientRect().width;
    const x = ring.left - plot.left + ring.width * [.16, .84, .5][genderPoint] - width / 2;
    tip.style.left = Math.max(0, Math.min(x, plot.width - width)) + 'px';
    tip.style.top = ring.top - plot.top + (genderPoint === 2 ? ring.height * .64 : 0) + 'px';
  }

  function toggleChartSeries(trigger, chart, hidden, index) {
    const visible = hidden.has(index);
    if (visible) hidden.delete(index);
    else if (hidden.size < chart.querySelectorAll('[data-series]').length - 1) hidden.add(index);
    else return;

    trigger.setAttribute('aria-checked', String(visible));
    chart.querySelector('[data-series="' + index + '"]').toggleAttribute('data-hidden', !visible);
    if (chart.id === 'age-chart') chart.toggleAttribute('data-single-visible', hidden.size === 1);
    const area = chart.parentElement;
    const tipEntry = area.querySelector('[data-tip-series="' + index + '"]');
    if (tipEntry) tipEntry.hidden = !visible;
    positionChartTooltip(area);
  }

  function chartCurve(coordinates) {
    const [first, ...rest] = coordinates;
    const slopes = rest.map(([x, y], i) => (y - coordinates[i][1]) / (x - coordinates[i][0]));
    // Keep curves within the range of each pair of data points.
    const tangents = coordinates.map((_, i) => {
      const before = slopes[i - 1] ?? slopes[i] ?? 0;
      const after = slopes[i] ?? before;
      return before * after > 0 ? 2 * before * after / (before + after) : 0;
    });
    return 'M ' + first.join(' ') + rest.map(([x, y], i) => {
      const [previousX, previousY] = coordinates[i];
      const step = (x - previousX) / 3;
      return ` C ${previousX + step} ${previousY + tangents[i] * step} ${x - step} ${y - tangents[i + 1] * step} ${x} ${y}`;
    }).join('');
  }

  const chartAreaPath = (curve, coordinates, baseline) =>
    curve + ` L ${coordinates.at(-1)[0]} ${baseline} L ${coordinates[0][0]} ${baseline} Z`;

  function trendFill(coordinates, baseline) {
    const curve = chartCurve(coordinates);
    const area = chartAreaPath(curve, coordinates, baseline);
    return `<defs>
      <clipPath id="trend-positive"><rect width="351" height="${baseline}"/></clipPath>
      <clipPath id="trend-negative"><rect y="${baseline}" width="351" height="${157 - baseline}"/></clipPath>
    </defs>
    <path d="${area}" clip-path="url(#trend-positive)" fill="${graphPalette[0]}" fill-opacity=".1"/>
    <path d="${area}" clip-path="url(#trend-negative)" fill="${graphPalette[1]}" fill-opacity=".1"/>
    <path data-chart-line d="${curve}" fill="none" stroke="${graphPalette[0]}" stroke-width="1" stroke-linecap="round"/>`;
  }

  const chartAt = index => elements.content.querySelector(`svg[data-graph="${index}"]`);
  const chartCoordinates = plot => [...plot.querySelectorAll('circle')].map(dot => [
    Number(dot.getAttribute('cx')), Number(dot.getAttribute('cy'))
  ]);

  function chartSnapshot(chart) {
    if (!chart) return;
    return new Map([...chart.querySelectorAll('[data-series]')].map(plot => [
      plot.dataset.series, chartCoordinates(plot)
    ]));
  }

  function animateChart(chart, previous) {
    if (!chart || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const baseline = Number(chart.dataset.baseline);
    const plots = [...chart.querySelectorAll('[data-series]')].map(plot => {
      const target = chartCoordinates(plot);
      const from = previous?.get(plot.dataset.series);
      return {
        target,
        start: from?.length === target.length ? from : target.map(([x, y], i) => {
          if (!from) return [x, baseline + (y - baseline) * .12];
          const sample = target.length === 1 ? (from.length - 1) / 2 : i * (from.length - 1) / (target.length - 1);
          const first = from[Math.floor(sample)][1];
          return [x, first + (from[Math.ceil(sample)][1] - first) * (sample % 1)];
        }),
        line: plot.querySelector('[data-chart-line]'),
        fills: plot.querySelectorAll('[clip-path]'),
        dots: plot.querySelectorAll('circle')
      };
    });

    function draw(progress) {
      for (const { start, target, line, fills, dots } of plots) {
        const coordinates = target.map(([x, y], i) => [
          x + (start[i][0] - x) * (1 - progress),
          y + (start[i][1] - y) * (1 - progress)
        ]);
        const curve = chartCurve(coordinates);
        line.setAttribute('d', curve);
        if (fills.length) {
          const area = chartAreaPath(curve, coordinates, baseline);
          fills.forEach(fill => fill.setAttribute('d', area));
        }
        coordinates.forEach(([x, y], i) => {
          dots[i].setAttribute('cx', x);
          dots[i].setAttribute('cy', y);
        });
      }
    }

    const duration = 450;
    const startTime = performance.now();
    let frameId;
    // An embedded document can temporarily stop receiving animation frames.
    const completion = setTimeout(() => {
      cancelAnimationFrame(frameId);
      if (chart.isConnected) draw(1);
    }, duration);
    if (previous) draw(0);
    function frame(now) {
      if (!chart.isConnected) {
        clearTimeout(completion);
        return;
      }
      const elapsed = Math.max(0, Math.min(1, (now - startTime) / duration));
      draw(elapsed * elapsed * (3 - 2 * elapsed));
      if (elapsed < 1) frameId = requestAnimationFrame(frame);
      else clearTimeout(completion);
    }
    frameId = requestAnimationFrame(frame);
  }

  function animateVisibleCharts(previous) {
    const viewport = elements.scroll.getBoundingClientRect();
    for (const chart of elements.content.querySelectorAll('svg[data-graph]')) {
      const bounds = chart.getBoundingClientRect();
      if (bounds.top < viewport.bottom && bounds.bottom > viewport.top) animateChart(chart, previous?.get(chart.dataset.graph));
    }
  }

  function chartHeading(index, title, options, selected) {
    const heading = options ? `<h2 class="visually-hidden">${copy(title)}</h2>
      <div class="rail graph-heading-tabs" data-graph-tabs="${index}" role="tablist" aria-label="Показатели графика">
        ${options.map((label, i) => `<button id="graph-tab-${index}-${i}" class="tab" data-action="graph-tab:${index}:${i}" role="tab" aria-selected="${i === selected}" aria-controls="graph-plot-${index}" tabindex="${i === selected ? 0 : -1}">${copy(label)}</button>`).join('')}
      </div>` : `<h2>${copy(title)}</h2>`;
    return `<div class="section-head chart-heading">${heading}<button class="icon-button" data-action="about-graph:${index}" aria-label="О графике «${esc(title)}»">${icon('info')}</button></div>`;
  }

  function notificationSummary() {
    return `<div class="graph-counter">
      <strong class="metric-value">346,7К</strong>
      <div class="graph-counter-label">Всего подписаны
        <button class="icon-button" data-action="notification-total" aria-label="О количестве подписанных на уведомления" aria-expanded="false">${icon('info', 16)}</button>
      </div>
      <div class="counter-tip" role="status" hidden>Общее количество пользователей, которые сейчас получают уведомления об обновлениях в сообществе</div>
    </div>`;
  }

  function lineGraph(index, title) {
    const state = graphState(index);
    const options = !detail && graphHeadingTabs[section]?.[index];
    if (options) title = options[state.heading];
    const valueUnit = graphUnit(index);
    const trend = valueUnit === 'trend';
    const notifications = !detail && section === 'community' && index === 6;
    const series = graphSeries(index, title);
    const lines = trend ? [graphValues(index, { values: subscriberTrend }, state, valueUnit)]
      : series.map(line => graphValues(index, line, state, valueUnit));
    const scale = graphScale(lines, valueUnit);
    const tickLabels = scale.ticks.map(value => graphAmount(value, valueUnit, true));
    const { labelEnd, gridStart, plotStart } = graphAxisLayout(tickLabels);
    const plotEnd = 336;
    const vx = (i, length) => length === 1 ? (plotStart + plotEnd) / 2 : plotStart + i * (plotEnd - plotStart) / (length - 1);
    const vy = value => 157 - (value - scale.min) / (scale.max - scale.min) * 144;
    const grid = scale.ticks.map((value, i) =>
      `<line x1="${gridStart}" x2="341" y1="${vy(value)}" y2="${vy(value)}" stroke="#edf0f3"/>
       <text data-axis-value="${value}" x="${labelEnd}" y="${vy(value) + 3}" text-anchor="end" fill="#647286" font-size="${axisFontSize}">${esc(tickLabels[i])}</text>`
    ).join('');
    const vectors = lines.map((values, i) => {
      const coordinates = values.map((value, j) => [vx(j, values.length), vy(value)]);
      const plot = trend ? trendFill(coordinates, vy(17842500))
        : `<path data-chart-line d="${chartCurve(coordinates)}" fill="none" stroke="${series[i].color}" stroke-width="1.35" stroke-linecap="round"/>`;
      return `<g class="chart-series" data-series="${i}"${state.hidden.has(i) ? ' data-hidden' : ''}>
        ${plot}
        ${coordinates.map(([x, y], j) => `<circle cx="${x}" cy="${y}" r="${state.point === j ? 4.2 : 2.5}" fill="white" stroke="${series[i].color}" stroke-width="1.15" pointer-events="none"/>`).join('')}
      </g>`;
    }).join('');
    const dateLabels = calendar.tickDates(period.start, period.end, lines[0].length);
    const ticks = dateLabels.map((label, i) => `<text x="${vx(i, dateLabels.length)}" y="177" fill="#647286" font-size="9" text-anchor="middle">${label}</text>`).join('');
    const position = state.point;
    const marker = position === null ? '' : `<line data-tooltip-anchor x1="${vx(position, lines[0].length)}" x2="${vx(position, lines[0].length)}" y1="8" y2="157" stroke="#818c99" stroke-dasharray="3 4"/>`;
    const tip = position === null ? '' : richTooltip(dateLabels[position] + ' ' + period.end.slice(0, 4) + ' г.',
      series.map((line, i) => [line.label, graphAmount(lines[i][position], valueUnit), line.color, state.hidden.has(i)]));
    const unit = button(state.unit, 'unit:' + index, 'filter-down');
    const audienceFilter = trend || notifications || section === 'widgets' ? '' : button(state.segment, 'segment:' + index, 'filter-down');
    return `<section class="chart-card" id="chart-${index}"${trend ? ' data-trend' : ''}>
      ${chartHeading(index, title, options, state.heading)}
      <div class="chart-controls ${options ? 'chart-controls-tabs' : ''}">${!detail && section === 'community' && index === 5 ? audienceFilter + unit : unit + audienceFilter}</div>
      ${notifications ? notificationSummary() : ''}
      <div id="graph-plot-${index}" class="chart-area"${options ? ` role="tabpanel" aria-labelledby="graph-tab-${index}-${state.heading}"` : ''}><svg class="chart chart-interactive" data-graph="${index}" data-baseline="${trend ? vy(17842500) : 157}" data-points="${lines[0].length}" data-plot-start="${plotStart}" data-plot-end="${plotEnd}" viewBox="0 0 351 186" role="img" aria-label="${esc(title)}">${grid}${vectors}${marker}${ticks}</svg>${tip}</div>
      ${trend ? '' : `<div class="legend">${chartLegend(series, index, state)}</div>`}
    </section>`;
  }

  function ranked(group, limit = 5, showAbsolute = false) {
    return group.rows.slice(0, limit).map(([name, value, absolute], i) => `<div class="audience-row">
      <span>${i + 1}. ${copy(name)}</span><span class="rank-values">${showAbsolute && absolute ? `<span class="rank-absolute">${copy(absolute)} · </span>` : ''}${copy(value)}</span>
      <div class="progress" aria-hidden="true"><span style="width:${parseMetric(value) || 0}%"></span></div>
    </div>`).join('');
  }

  function communityInterests() {
    return `<section class="audience-block community-interests">
      <h2>Интересующие аудиторию сообщества</h2>
      <ol class="interest-rows">
        ${audienceCommunities.map(([name, length], i) => `<li class="interest-row">
          <img src="./covers/community-${i}.png" width="40" height="40" alt="" loading="lazy">
          <div class="interest-label">
            <span>${i + 1}. ${copy(name)}</span>
            <div class="progress" aria-hidden="true"><span style="width:${length / 299 * 100}%"></span></div>
          </div>
        </li>`).join('')}
      </ol>
    </section>`;
  }

  function audienceView() {
    const colors = genderValues.map(([, , color]) => color);
    const groups = ['до 18','18–20','21–23','24–26','27–29','30–34','35–44','45+'];
    const genders = ['Мужчины', 'Женщины'];
    const age = [[17,15],[24,28],[16,14],[12,14],[7,4],[5,4],[3,2],[2,1]];
    const bars = genders.map((_, series) => `<g class="chart-series age-series" data-series="${series}"${ageState.hidden.has(series) ? ' data-hidden' : ''}>
      ${age.map((values, i) => {
        const x = 44 + i * 37.5 + series * 7;
        const height = values[series] * 4.4;
        const opacity = ageState.point == null || ageState.point === i ? 1 : .38;
        return `<rect x="${x}" y="${161 - height}" width="6" height="${height}" rx="3" fill="${colors[series]}" opacity="${opacity}"/>`;
      }).join('')}
    </g>`).join('');
    const grid = [5,10,15,20,25,30].map(value => `<line x1="34" x2="338" y1="${161-value*4.4}" y2="${161-value*4.4}" stroke="#edf0f3"/>
      <text x="26" y="${164-value*4.4}" text-anchor="end" fill="#647286" font-size="10">${value}%</text>`).join('');
    const ticks = groups.map((group, i) => `<text x="${50.5 + i * 37.5}" y="178" text-anchor="middle" fill="#818c99" font-size="10">${group}</text>`).join('');
    const ageTip = ageState.point == null ? '' : richTooltip(groups[ageState.point] + ' лет',
      genders.map((gender, i) => [gender, age[ageState.point][i] + '%', colors[i], ageState.hidden.has(i)]),
      100 * (50.5 + ageState.point * 37.5) / 351);
    return `<section class="audience-block"><h2>Пол</h2><div class="chart-area gender-chart"><button class="donut" data-gender-chart style="--donut-blue:${colors[0]};--donut-pink:${colors[1]}" aria-label="Мужчины 33%, женщины 38%, не указан 29%. Подробнее"></button>${genderTooltip()}</div>
      <div class="legend">${['Мужчины · 33%', 'Женщины · 38%', 'Не указан · 29%'].map((label, i) => `<span class="legend-item" style="--series:${colors[i]}"><span class="swatch"></span>${label}</span>`).join('')}</div></section>
      <section class="audience-block"><h2>Возраст</h2>
        <div class="chart-area"><svg id="age-chart" class="chart chart-interactive"${ageState.hidden.size === 1 ? ' data-single-visible' : ''} viewBox="0 0 351 187" role="img" aria-label="Возраст аудитории">${grid}${bars}${ticks}</svg>${ageTip}</div>
        <div class="legend">${genders.map((label, index) => legendControl(label, colors[index], 'age-legend:' + index, !ageState.hidden.has(index))).join('')}</div>
      </section>
      ${Object.entries(audience).map(([key, group]) => {
        const allRows = key === 'cities' ? audienceCityDetails[section === 'community' ? 'community' : 'media'].rows : group.rows;
        return `<section class="audience-block"><div class="section-head"><h2>${copy(group.title)}</h2>${allRows.length > 5 ? button('Показать все', 'audience:' + key, 'back').replace('m15 19-7-7 7-7', 'm9 5 7 7-7 7') : ''}</div>${ranked(group)}</section>`;
      }).join('')}
      ${section === 'community' ? communityInterests() : ''}`;
  }

  function sortFor(type) {
    return sorts.get(type) || { metric: sortMetrics[type]?.[0] || 'date', direction: 'desc' };
  }

  function cover(row) {
    const portrait = ['stories', 'archive', 'moments', 'clips'].includes(row.type);
    const landscape = row.type === 'videos';
    const shape = portrait ? 'portrait' : landscape ? 'landscape' : '';
    if (row.cover) return `<img class="cover ${shape}" src="${esc(row.cover)}" alt="" width="${portrait ? 56 : landscape ? 92 : 64}" height="${portrait ? 72 : landscape ? 56 : 64}">`;
    const symbol = row.type === 'tracks' || row.type === 'albums' ? 'music'
      : row.type === 'posts' || row.type === 'donors' ? 'article' : 'play';
    return `<span class="cover" aria-hidden="true">${icon(symbol, 22)}</span>`;
  }

  function chooseGraphHeading(index, next) {
    const state = graphState(index);
    if (state.heading === next) return false;
    state.heading = next;
    state.hidden.clear();
    state.point = null;
    return true;
  }

  function rowView(row, metric) {
    const defaults = row.visibleMetrics || [];
    const metrics = row.type === 'donors' ? [] : [...new Set([metric, ...defaults])].filter(key => key !== 'date' && row[key] != null).slice(0, 4);
    return `<li><button class="row" data-row="${row.id}" aria-label="${esc(row.title + ', ' + row.subtitle)}">
      ${cover(row)}<span class="row-text"><span class="row-metrics">${metrics.map(key =>
        `<span class="row-metric ${metric === key ? 'primary' : ''}" aria-label="${esc(labels[key] + ': ' + amount(row[key]))}">${icon(key, 16)}${amount(row[key])}</span>`).join('')}</span>
      <span class="row-title">${copy(row.title)}</span><span class="row-meta">${copy(row.subtitle)}</span></span></button></li>`;
  }

  function tableView(type) {
    const table = tables[type];
    const { metric, direction } = sortFor(type);
    const rows = table.rows.slice().sort(compareRows(metric, direction));
    const sortControl = sortMetrics[type].length > 1 ? button(labels[metric], 'sort:' + type) : `<span class="plain-button">${copy(labels[metric])}</span>`;
    return `<div class="table-head"><h2>${copy(table.title)}</h2><div class="table-tools">
        ${sortControl}
        <button class="direction" data-action="direction:${type}" aria-label="Порядок: по ${direction === 'desc' ? 'убыванию' : 'возрастанию'}. Изменить" title="Изменить порядок">${icon(direction === 'desc' ? 'descending' : 'ascending', 18)}</button>
      </div></div>
      <ul class="rows">${rows.map(row => rowView(row, metric)).join('')}</ul>`;
  }

  function detailView(row) {
    const keys = Object.keys(labels).filter(key => key !== 'date' && row[key] != null);
    const values = keys.map(key => [key === 'total' ? formatted.format(row[key]) + ' ₽' : amount(row[key]), '', labels[key]]);
    return `<article class="detail-entry">
      <div class="detail-lead">${cover(row)}<div><h2>${copy(row.title)}</h2><p class="row-meta">${copy(row.subtitle)}</p></div></div>
      ${summary(values)}${lineGraph(0, 'Динамика показателей')}</article>`;
  }

  function render() {
    const position = elements.scroll.scrollTop;
    elements.content.dataset.section = section;
    const cards = tab === 'support' ? [] : overview[section] || [];
    const graphNames = tab === 'support' ? ['Доны', 'Регулярная поддержка'] : graphTitles[section];
    elements.content.innerHTML = detail ? detailView(detail) : tables[tab] ? tableView(tab)
      : tab === 'audience' ? audienceView()
      : summary(cards) + graphNames.map((title, index) => lineGraph(index, title)).join('');
    for (const rail of elements.content.querySelectorAll('[data-graph-tabs]')) {
      rail.scrollLeft = graphState(Number(rail.dataset.graphTabs)).headingScroll;
    }
    elements.scroll.scrollTop = position;
    positionChartTooltips();
  }

  const closeButton = $('close');
  function openModal(config, trigger, push = true) {
    if (closing || modal) return;
    modal = config;
    modalTrigger = trigger;
    elements.dialog.dataset.presentation = config.presentation || 'page';
    const calendarOpen = config.presentation === 'calendar';
    const calendarCancel = elements.dialog.querySelector('.calendar-cancel');
    const calendarDone = elements.dialog.querySelector('.calendar-done');
    closeButton.hidden = calendarOpen || config.presentation === 'action';
    calendarCancel.hidden = !calendarOpen;
    calendarDone.hidden = !calendarOpen;
    $('modal-title').textContent = typography(config.title);
    $('modal-title').hidden = config.presentation === 'action';
    const subtitle = $('modal-subtitle');
    subtitle.textContent = typography(config.subtitle);
    subtitle.hidden = !config.subtitle;
    if ($('modal-title').hidden) {
      elements.dialog.setAttribute('aria-label', config.title);
      elements.dialog.removeAttribute('aria-labelledby');
    } else {
      elements.dialog.removeAttribute('aria-label');
      elements.dialog.setAttribute('aria-labelledby', 'modal-title');
    }
    elements.modalContent.innerHTML = config.presentation === 'action'
      ? config.options.map(([value, name]) =>
        `<button class="action-option" type="button" data-option="${esc(value)}" aria-pressed="${value === config.value}">${copy(name)}</button>`
      ).join('')
      : config.options ? config.options.map(([value, name]) => `
      <label class="option"><input type="radio" name="choice" value="${esc(value)}" ${value === config.value ? 'checked' : ''}>
      <span>${copy(name)}</span><span class="option-indicator">${icon('check', 24)}</span></label>`
    ).join('') : config.html;
    elements.modalActions.innerHTML = config.presentation === 'action'
      ? '<button class="action-cancel" type="button" data-cancel>Отмена</button>'
      : config.options ? '<button class="primary-button" type="submit">Применить</button>' : '';
    document.body.classList.add('sheet-open');
    elements.dialog.showModal();
    (calendarOpen ? calendarCancel : config.presentation === 'action'
      ? elements.modalActions.querySelector('button') : closeButton).focus({ preventScroll: true });
    if (push) history.pushState({ screen: 'sheet', row: detail?.id, modalAction: config.action }, '');
  }
  function dismiss() {
    if (!modal || closing) return;
    closing = true;
    if (history.state?.screen === 'sheet') history.back();
    else finishModal();
  }
  function finishModal(after) {
    if (!modal) return after?.();
    const applyAfterClose = modal.applyAfterClose;
    closing = true;
    elements.dialog.classList.add('is-closing');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      elements.dialog.close();
      elements.dialog.classList.remove('is-closing');
      sheet.style.transform = '';
      sheet.style.removeProperty('--drag-offset');
      document.body.classList.remove('sheet-open');
      const trigger = modalTrigger;
      modal = null;
      closing = false;
      modalTrigger = null;
      after?.();
      applyAfterClose?.();
      const target = trigger?.isConnected ? trigger
        : trigger?.dataset.action ? [...document.querySelectorAll('[data-action]')].find(button => button.dataset.action === trigger.dataset.action) : null;
      target?.focus({ preventScroll: true });
    }, reduce ? 0 : 195);
  }

  function openDetail(row, push = true) {
    if (!detail) viewScroll.set(viewportKey(), elements.scroll.scrollTop);
    detail = row;
    if (push) history.pushState({ screen: 'detail', row: row.id }, '');
    updateNavigation();
    render();
    elements.scroll.scrollTop = 0;
  }
  function leaveDetail() {
    const previous = detail;
    detail = null;
    updateNavigation();
    render();
    elements.scroll.scrollTop = viewScroll.get(viewportKey()) || 0;
    elements.content.querySelector('[data-row="' + previous.id + '"]')?.focus({ preventScroll: true });
  }
  function findRow(id) {
    return Object.values(tables).flatMap(table => table.rows).find(row => row.id === id);
  }

  function applyPeriod(value) {
    const changed = period.start !== value.start || period.end !== value.end;
    if (!changed && period.key === value.key) return;
    const previous = new Map([...elements.content.querySelectorAll('svg[data-graph]')].map(chart => [
      chart.dataset.graph, chartSnapshot(chart)
    ]));
    period = value;
    graphs.forEach(state => { state.point = null; });
    updateNavigation();
    render();
    if (changed) animateVisibleCharts(previous);
  }

  function swapModal(action) {
    const trigger = modalTrigger;
    elements.dialog.close();
    modal = null;
    history.replaceState({ screen: 'sheet', row: detail?.id, modalAction: action }, '');
    chooseAction(action, trigger, false);
  }

  function chooseAction(action, trigger, push = true) {
    const [kind, key, extra] = action.split(':');
    const show = config => openModal({ ...config, action }, trigger, push);
    const choose = (title, items, value, apply) => show({
      presentation: 'action', title, options: items.map(item => [item, item]), value, apply
    });
    if (kind === 'sort') {
      if (sortMetrics[key].length < 2) return;
      const state = sortFor(key);
      show({ title: 'Сортировка', options: sortMetrics[key].map(metric => [metric, labels[metric]]),
        value: state.metric, apply: value => { sorts.set(key, { ...state, metric: value }); render(); } });
    } else if (kind === 'direction') {
      const state = sortFor(key);
      sorts.set(key, { ...state, direction: state.direction === 'asc' ? 'desc' : 'asc' });
      render();
      elements.content.querySelector('[data-action="' + action + '"]')?.focus({ preventScroll: true });
    } else if (kind === 'unit' || kind === 'segment') {
      const state = graphState(Number(key));
      choose(kind === 'unit' ? 'Группировка' : 'Аудитория', kind === 'unit' ? units : segments, state[kind], value => {
        if (value === state[kind]) return;
        modal.applyAfterClose = () => {
          const previous = chartSnapshot(chartAt(key));
          state[kind] = value;
          state.point = null;
          render();
          animateChart(chartAt(key), previous);
        };
      });
    } else if (kind === 'graph-tab') {
      const current = graphState(Number(key)).heading;
      if (!chooseGraphHeading(Number(key), Number(extra))) return;
      const previous = chartSnapshot(chartAt(key));
      render();
      animateChart(chartAt(key), previous);
      const selected = $('graph-tab-' + key + '-' + extra);
      selected.focus({ preventScroll: true });
      revealTab(selected, { direction: Math.sign(Number(extra) - current) });
    } else if (kind === 'notification-total') {
      const tip = trigger.closest('.graph-counter').querySelector('.counter-tip');
      tip.hidden = !tip.hidden;
      if (!tip.hidden) positionCounterTip(tip);
      trigger.setAttribute('aria-expanded', String(!tip.hidden));
    } else if (kind === 'legend') {
      const chart = elements.content.querySelector('[data-graph="' + key + '"]');
      toggleChartSeries(trigger, chart, graphState(Number(key)).hidden, Number(extra));
    } else if (kind === 'age-legend') {
      toggleChartSeries(trigger, $('age-chart'), ageState.hidden, Number(key));
    } else if (kind === 'period') {
      show({ presentation: 'action', title: 'Период',
        options: [...calendar.presets.map(([value, name]) => [value, name]), ['custom', 'Указать период']],
        value: period.key, apply: value => {
          if (value === 'custom') {
            swapModal('custom-period');
            return false;
          }
          modal.applyAfterClose = () => applyPeriod(calendar.presetRange(value));
        } });
    } else if (kind === 'custom-period') {
      show({ presentation: 'calendar', title: 'Календарь', html: calendar.markup(period),
        apply: value => { modal.applyAfterClose = () => applyPeriod({ ...value, key: 'custom' }); } });
    } else if (kind === 'audience') {
      const group = audience[key];
      const source = key === 'cities' ? audienceCityDetails[section === 'community' ? 'community' : 'media'] : group;
      show({ presentation: 'ranking', title: group.title, subtitle: source.subtitle, html: ranked(source, Infinity, true) });
    } else if (kind === 'metric') {
      const metric = Number(key);
      const index = detail ? 0 : metricTargets[section]?.[metric] ?? 0;
      const heading = detail ? undefined : (section === 'community' ? { 1: 1, 4: 0, 5: 1, 6: 2 }[metric]
        : section === 'stories' && metric < 2 ? metric : undefined);
      if (heading !== undefined && chooseGraphHeading(index, heading)) render();
      const graph = $('chart-' + index);
      if (!graph) return;
      const { scroll } = elements;
      const top = scroll.scrollTop + graph.getBoundingClientRect().top - scroll.getBoundingClientRect().top - scroll.clientTop;
      scroll.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    } else if (kind === 'about-graph') {
      const title = $('chart-' + key).querySelector('h2').textContent;
      const group = tab === 'support' ? 'support' : section;
      const hintIndex = section === 'widgets' ? graphState(Number(key)).heading : Number(key);
      const hint = detail ? chartHints.detail : chartHints[group][hintIndex];
      const html = [hint].flat().map(paragraph => `<p>${copy(paragraph)}</p>`).join('');
      show({ presentation: 'chart-hint', title, html });
    } else if (kind === 'info') {
      show({ title: 'О статистике',
        html: '<p>Интерактивный прототип. Строки таблиц и доступные значения взяты из дизайн-макетов. Графики используют демонстрационные данные.</p>' });
    }
  }

  elements.top.addEventListener('click', event => {
    const button = event.target.closest('[data-section]');
    if (!button) return;
    const next = button.dataset.section;
    changeTab(next, selection[next] || sectionTabs[next][1][0][0]);
  });
  elements.sub.addEventListener('click', event => {
    const button = event.target.closest('[data-tab]');
    if (button) changeTab(section, button.dataset.tab);
  });
  for (const rail of [elements.top, elements.sub]) {
    rail.addEventListener('keydown', event => {
      const buttons = [...rail.querySelectorAll('button')];
      const index = buttons.indexOf(event.target);
      const positions = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: buttons.length - 1 };
      if (index < 0 || !(event.key in positions)) return;
      event.preventDefault();
      const target = buttons[(positions[event.key] + buttons.length) % buttons.length];
      target.click();
      target.focus({ preventScroll: true });
    });
  }
  elements.content.addEventListener('click', event => {
    const target = event.target.closest('[data-action], [data-row]');
    if (target?.dataset.action) chooseAction(target.dataset.action, target);
    if (target?.dataset.row) openDetail(findRow(target.dataset.row));
    const genderChart = event.target.closest('[data-gender-chart]');
    if (genderChart) {
      const bounds = genderChart.getBoundingClientRect();
      const x = event.clientX - bounds.left - bounds.width / 2;
      const y = event.clientY - bounds.top - bounds.height / 2;
      const position = (Math.atan2(x, -y) / (Math.PI * 2) + 1) % 1;
      const point = !event.detail ? 0 : position < .38 ? 1 : position < .67 ? 2 : 0;
      genderPoint = genderPoint === point ? null : point;
      const area = genderChart.parentElement;
      area.querySelector('.rich-tooltip')?.remove();
      area.insertAdjacentHTML('beforeend', genderTooltip());
      positionGenderTooltip(genderChart);
      return;
    }
    const chart = event.target.closest('.chart-interactive');
    if (!chart) return;
    const bounds = chart.getBoundingClientRect();
    const relative = (event.clientX - bounds.left) * 351 / bounds.width;
    if (chart.id === 'age-chart') {
      const point = Math.max(0, Math.min(7, Math.round((relative - 50.5) / 37.5)));
      ageState.point = ageState.point === point ? null : point;
    } else {
      const state = graphState(Number(chart.dataset.graph));
      const count = Number(chart.dataset.points);
      const start = Number(chart.dataset.plotStart);
      const end = Number(chart.dataset.plotEnd);
      const point = Math.max(0, Math.min(count - 1, Math.round((relative - start) / (end - start) * (count - 1))));
      state.point = state.point === point ? null : point;
    }
    render();
  });
  elements.content.addEventListener('scroll', event => {
    const index = event.target.dataset?.graphTabs;
    if (index !== undefined) graphState(Number(index)).headingScroll = event.target.scrollLeft;
  }, true);
  elements.content.addEventListener('keydown', event => {
    const rail = event.target.closest('[data-graph-tabs]');
    if (!rail) return;
    const tabs = [...rail.querySelectorAll('[role="tab"]')];
    const index = tabs.indexOf(event.target);
    const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
    if (index < 0 || !(event.key in keys)) return;
    event.preventDefault();
    tabs[(keys[event.key] + tabs.length) % tabs.length].click();
  });
  function closeNotificationHint() {
    const tip = elements.content.querySelector('.counter-tip:not([hidden])');
    if (!tip) return;
    tip.hidden = true;
    tip.parentElement.querySelector('[aria-expanded]').setAttribute('aria-expanded', 'false');
  }
  document.addEventListener('click', event => {
    if (!event.target.closest('.graph-counter')) closeNotificationHint();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeNotificationHint();
  });
  $('period').addEventListener('click', event => chooseAction('period', event.currentTarget));
  window.addEventListener('resize', positionChartTooltips);
  $('info').innerHTML = icon('info', 24);
  $('info').addEventListener('click', event => chooseAction('info', event.currentTarget));
  $('back').innerHTML = icon('back', 22);
  $('back').addEventListener('click', () => history.back());
  closeButton.innerHTML = icon('close');
  closeButton.addEventListener('click', dismiss);
  elements.dialog.addEventListener('click', event => {
    if (event.target === elements.dialog || event.target.closest('[data-cancel]')) dismiss();
    if (modal?.presentation === 'calendar' && !closing) calendar.click(event);
    const option = event.target.closest('[data-option]');
    if (!option || !modal || closing) return;
    if (modal.apply(option.dataset.option) !== false) dismiss();
  });
  elements.dialog.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
  elements.dialog.addEventListener('input', event => {
    if (modal?.presentation === 'calendar' && event.target.type === 'date') calendar.update(event.target.form, event.target.name);
  });
  elements.dialog.addEventListener('submit', event => {
    event.preventDefault();
    if (!modal || closing) return;
    const value = modal.presentation === 'calendar' ? calendar.update(event.target) : new FormData(event.target).get('choice');
    if (value == null) return;
    modal.apply(value);
    dismiss();
  });
  const sheet = elements.dialog.querySelector('.sheet');
  const handle = sheet.querySelector('.sheet-header');
  handle.addEventListener('pointerdown', event => {
    if (closing || event.button !== 0 || event.target.closest('button')) return;
    drag = { top: event.clientY, time: performance.now(), id: event.pointerId };
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove', event => {
    if (event.pointerId === drag?.id) sheet.style.transform = 'translateY(' + Math.max(0, event.clientY - drag.top) + 'px)';
  });
  function endDrag(event) {
    if (event.pointerId !== drag?.id) return;
    const distance = event.clientY - drag.top;
    const elapsed = Math.max(1, performance.now() - drag.time);
    drag = null;
    if (event.type === 'pointerup' && (distance > 68 || distance > 25 && distance / elapsed > .45)) {
      sheet.style.setProperty('--drag-offset', distance + 'px');
      dismiss();
    } else {
      sheet.style.transform = '';
    }
  }
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);

  window.addEventListener('popstate', event => {
    const state = event.state || { screen: 'main' };
    if (modal) {
      finishModal(() => { if (!state.row && detail) leaveDetail(); });
      return;
    }
    if (state.row && !detail) {
      const row = findRow(state.row);
      if (row) openDetail(row, false);
    } else if (!state.row && detail) {
      leaveDetail();
    }
    if (state.screen === 'sheet' && state.modalAction) chooseAction(state.modalAction, null, false);
  });

  history.replaceState({ screen: 'main' }, '');
  makeTabs(elements.top, Object.entries(sectionTabs).map(([id, [title]]) => [id, title]), 'section');
  updateNavigation();
  render();
})();
