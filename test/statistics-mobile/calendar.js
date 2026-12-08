(() => {
  const formatDate = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  });
  const shortDate = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const monthTitle = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const monthNames = new Intl.DateTimeFormat('ru-RU', { month: 'long', timeZone: 'UTC' });
  const months = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
  const week = ['ПН','ВТ','СР','ЧТ','ПТ','СБ','ВС'];
  const demoToday = '2024-10-27';
  const dayMs = 86400000;
  const asDate = value => new Date(value + 'T12:00:00Z');
  const addDays = (value, days) => new Date(asDate(value).getTime() + days * dayMs).toISOString().slice(0, 10);
  const minDate = addDays(demoToday, -179);
  const pickers = new WeakMap();
  const presets = [
    ['today', 'Сегодня', 0, 0],
    ['yesterday', 'Вчера', -1, -1],
    ['week', 'Последние 7 дней', -6, 0],
    ['month', 'Последние 30 дней', -29, 0]
  ];

  function formatRange(start, end, includeYears = false) {
    const short = value => asDate(value).getUTCDate() + ' ' + months[asDate(value).getUTCMonth()];
    if (start === end) return short(start);
    if (start.slice(0, 7) === end.slice(0, 7)) {
      return asDate(start).getUTCDate() + '–' + short(end);
    }
    const withYears = includeYears && start.slice(0, 4) !== end.slice(0, 4);
    return short(start) + (withYears ? ' ' + start.slice(0, 4) : '') + ' — ' + short(end) + (withYears ? ' ' + end.slice(0, 4) : '');
  }

  function presetRange(id) {
    const [key, name, from, to] = presets.find(([key]) => key === id);
    return { key, name, start: addDays(demoToday, from), end: addDays(demoToday, to) };
  }

  function tickDates(start, end, size) {
    const first = asDate(start).getTime();
    const length = asDate(end).getTime() - first;
    return Array.from({ length: size }, (_, index) => {
      const day = first + Math.round((length / 86400000) * index / Math.max(1, size - 1)) * 86400000;
      return shortDate.format(day).replace(/\.$/, '');
    });
  }

  function markup({start, end}) {
    return `<div class="calendar-fields">
      <div class="date-field"><span id="calendar-start-label">Начало периода</span><button type="button" class="date-control" data-date-field="start" aria-labelledby="calendar-start-label calendar-start-date" aria-describedby="start-error">
        <time id="calendar-start-date" datetime="${start}">${formatDate.format(asDate(start)).replace(/ г\.$/, '')}</time>
      </button><input type="date" name="start" value="${start}" hidden></div>
      <p class="calendar-error" id="start-error" role="status" hidden></p>
      <div class="date-field"><span id="calendar-end-label">Окончание периода</span><button type="button" class="date-control" data-date-field="end" aria-labelledby="calendar-end-label calendar-end-date" aria-describedby="end-error">
        <time id="calendar-end-date" datetime="${end}">${formatDate.format(asDate(end)).replace(/ г\.$/, '')}</time>
      </button><input type="date" name="end" value="${end}" hidden></div>
      <p class="calendar-error" id="end-error" role="status" hidden></p>
      <p class="calendar-note">Время московское (GMT+3). Данные на графиках появляются через два часа.</p>
      <div class="date-picker" hidden></div>
    </div>`;
  }

  function update(form, changed = 'start') {
    const start = form.elements.start;
    const end = form.elements.end;
    const reversed = start.value && end.value && start.value > end.value;
    let valid = Boolean(start.value && end.value);
    for (const field of [start, end]) {
      const error = form.querySelector('#' + field.name + '-error');
      const value = field.value;
      const rangeError = field === start ? 'Не может быть позже окончания периода' : 'Не может быть раньше начала периода';
      const text = value > demoToday ? 'Не может быть позже сегодняшней даты'
        : value && value < minDate ? 'Можно смотреть статистику только за последние 180 дней — с ' + formatDate.format(asDate(minDate))
        : reversed && field.name === changed ? rangeError : '';
      error.hidden = !text;
      error.textContent = text;
      const control = form.querySelector('[data-date-field="' + field.name + '"]');
      control.setAttribute('aria-invalid', String(Boolean(text)));
      valid = valid && !text;
      const time = control.querySelector('time');
      time.dateTime = field.value;
      time.textContent = field.value ? formatDate.format(asDate(field.value)).replace(/ г\.$/, '') : 'Выбрать дату';
    }
    form.querySelector('.calendar-done').disabled = !valid;
    return valid ? { start: start.value, end: end.value } : null;
  }

  function drawPicker(form, state) {
    const panel = form.querySelector('.date-picker');
    const first = new Date(Date.UTC(state.year, state.month, 1));
    const length = new Date(Date.UTC(state.year, state.month + 1, 0)).getUTCDate();
    const offset = (first.getUTCDay() + 6) % 7;
    const firstLabel = monthTitle.format(first).replace(/ г\.$/, '');
    const caption = firstLabel[0].toUpperCase() + firstLabel.slice(1);
    panel.hidden = false;
    const grid = state.monthList ? `<div class="month-grid">${months.map((label, index) =>
      `<button type="button" data-picker-month="${index}" aria-pressed="${index === state.month}">${monthNames.format(new Date(Date.UTC(state.year, index, 1)))}</button>`
    ).join('')}</div>` : `<div class="date-grid">
      ${week.map(label => `<span class="week-day">${label}</span>`).join('')}
      ${'<span></span>'.repeat(offset)}
      ${Array.from({ length }, (_, i) => {
        const value = new Date(Date.UTC(state.year, state.month, i + 1)).toISOString().slice(0, 10);
        return `<button type="button" data-picker-day="${value}" aria-pressed="${value === state.value}" aria-label="${formatDate.format(asDate(value))}">${i + 1}</button>`;
      }).join('')}
    </div>`;
    panel.innerHTML = `<div class="picker-header">
      <button type="button" class="picker-month" data-picker-nav="months" aria-expanded="${state.monthList}">${caption}<span aria-hidden="true">›</span></button>
      <button type="button" data-picker-nav="previous" aria-label="Предыдущий ${state.monthList ? 'год' : 'месяц'}">‹</button>
      <button type="button" data-picker-nav="next" aria-label="Следующий ${state.monthList ? 'год' : 'месяц'}">›</button>
    </div>${grid}<div class="picker-footer"><button type="button" data-picker-nav="reset">Сбросить</button>
    <button type="button" data-picker-nav="done">Готово</button></div>`;
  }

  function click(event) {
    const button = event.target.closest('button');
    if (!button) return;
    const form = button.form;
    const { dateField, pickerDay, pickerMonth, pickerNav } = button.dataset;
    if (dateField) {
      const value = form.elements[dateField].value;
      const date = asDate(value);
      const state = { field: dateField, value, year: date.getUTCFullYear(), month: date.getUTCMonth(), monthList: false };
      pickers.set(form, state);
      drawPicker(form, state);
      return;
    }
    const state = pickers.get(form);
    if (!state || !(pickerNav || pickerDay || pickerMonth !== undefined)) return;
    if (pickerNav === 'done') {
      form.elements[state.field].value = state.value;
      form.querySelector('.date-picker').hidden = true;
      form.querySelector('[data-date-field="' + state.field + '"]').focus({ preventScroll: true });
      update(form, state.field);
      return;
    }
    if (pickerNav === 'reset') {
      state.value = form.elements[state.field].value;
      const date = asDate(state.value);
      state.year = date.getUTCFullYear();
      state.month = date.getUTCMonth();
    } else if (pickerNav === 'months') {
      state.monthList = !state.monthList;
    } else if (pickerNav) {
      const distance = pickerNav === 'previous' ? -1 : 1;
      const date = new Date(Date.UTC(state.year + (state.monthList ? distance : 0), state.month + (state.monthList ? 0 : distance), 1));
      state.year = date.getUTCFullYear();
      state.month = date.getUTCMonth();
    } else if (pickerDay) {
      state.value = pickerDay;
    } else {
      state.month = Number(pickerMonth);
      state.monthList = false;
    }
    drawPicker(form, state);
    if (pickerDay) form.querySelector('[data-picker-day="' + pickerDay + '"]')?.focus({ preventScroll: true });
  }

  globalThis.StatisticsCalendar = { formatRange, tickDates, markup, update, click, presetRange, presets };
})();
