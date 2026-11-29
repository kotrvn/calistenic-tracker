import { exercises, plans, photo } from './exercises.js';

const key = 'ritm-workout-v1';
const dateKey = (date = new Date()) => [date.getFullYear(), date.getMonth() + 1, date.getDate()]
  .map((part, index) => String(part).padStart(index ? 2 : 4, '0')).join('-');
const parseDate = (value) => new Date(`${value}T12:00:00`);
const dayNumber = (value) => Date.parse(`${value}T00:00:00Z`) / 86400000;
const dateLabel = (value, options = { day: 'numeric', month: 'long' }) =>
  new Intl.DateTimeFormat('ru', options).format(parseDate(value));
const today = () => dateKey();
const defaultState = () => ({ anchor: today(), drafts: {}, history: [], measures: [], food: [], restUntil: 0 });
let state = defaultState();
try {
  state = { ...state, ...JSON.parse(localStorage.getItem(key) || '{}') };
} catch (error) {
  console.warn('Не удалось загрузить данные', error);
}
const view = document.querySelector('#view');
const rest = document.querySelector('#rest');
const dialog = document.querySelector('#dialog');
const status = document.querySelector('#status');
const install = document.querySelector('#install');
const announce = (message) => { status.textContent = message; };
const save = () => {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    return true;
  } catch (error) {
    console.warn('Не удалось сохранить данные', error);
    alert('Не удалось сохранить данные на устройстве. Проверь настройки хранилища браузера.');
    return false;
  }
};
const html = (value) => String(value).replace(/[&<>"']/g, (char) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const offset = (day) => dayNumber(day) - dayNumber(state.anchor);
const planFor = (day) => ((Math.floor(offset(day) / 2) % plans.length) + plans.length) % plans.length;
let selectedPlan = planFor(today());
let activeDate = today();
let technique;
let installPrompt;

function draftId() {
  return `${today()}:${selectedPlan}`;
}
function draft() {
  return state.drafts[draftId()] || {};
}
function prescription() {
  const deload = Math.floor(Math.max(0, offset(today())) / 7) % 4 === 3;
  const previous = state.history.filter((entry) => entry.plan === selectedPlan && entry.date < today()).slice(-2);
  return plans[selectedPlan].items.map(([id, sets, baseline]) => {
    if (deload) return [id, Math.max(1, sets - 1), baseline];
    const completed = previous.length === 2 && previous.every((entry) => entry.reps[id]?.length >= sets);
    const target = completed ? Math.max(baseline, Math.min(baseline + 4,
      Math.min(...previous.flatMap((entry) => entry.reps[id])) + 1)) : baseline;
    return [id, sets, target];
  });
}
function summary() {
  const items = prescription();
  return {
    total: items.reduce((sum, [, sets]) => sum + sets, 0),
    done: items.reduce((sum, [id, count]) =>
      sum + Array.from({ length: count }, (_, i) => draft()[`${id}:${i}`]?.done).filter(Boolean).length, 0),
  };
}
function sectionTitle(title, description) {
  return `<header class="page-title"><h1>${title}</h1><p class="subtle">${description}</p></header>`;
}
function week() {
  const base = parseDate(today());
  base.setDate(base.getDate() - (base.getDay() + 6) % 7);
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(base);
    date.setDate(base.getDate() + i);
    const value = dateKey(date);
    const scheduled = offset(value) >= 0 && offset(value) % 2 === 0;
    const current = value === today();
    const completed = state.history.some((entry) => entry.date === value);
    return `<div class="day ${current ? 'today' : ''} ${scheduled ? 'scheduled' : ''}">
      ${dateLabel(value, { weekday: 'short' })}<b aria-label="${dateLabel(value)}${completed ? ', завершено' : scheduled ? `, тренировка ${plans[planFor(value)].label}` : ''}">${completed ? '✓' : date.getDate()}</b></div>`;
  }).join('');
}
function exerciseCard([id, sets, target]) {
  const exercise = exercises[id];
  return `<article class="card">
    <div class="exercise-head">
      <img src="${photo(exercise.slides[0][0])}" alt="" width="65" height="52">
      <button data-technique="${id}"><strong>${exercise.name}</strong><small>${sets} × ${target}${id === 'squat' ? ' · гиря 16 кг' : ''} · техника</small></button>
      <span class="chevron" aria-hidden="true">↗</span>
    </div>
    <div class="sets">${Array.from({ length: sets }, (_, index) => {
      const set = `${id}:${index}`;
      const value = draft()[set] || { reps: target, done: false };
      return `<div class="set ${value.done ? 'done' : ''}">
        <input type="number" min="0" max="999" inputmode="numeric" data-reps="${set}" value="${value.reps}" aria-label="${exercise.name}, повторения в подходе ${index + 1}">
        <button data-set="${set}" data-default="${target}" aria-pressed="${value.done}" aria-label="${exercise.name}, отметить подход ${index + 1}">✓</button>
      </div>`;
    }).join('')}</div>
  </article>`;
}
function training() {
  const plan = plans[selectedPlan];
  const reduced = prescription().some(([, count], i) => count < plan.items[i][1]);
  const { total, done } = summary();
  const scheduled = offset(today()) % 2 === 0;
  return `<section class="hero"><div>
      <span class="kicker">${dateLabel(today(), { weekday: 'long', day: 'numeric', month: 'long' })}</span>
      <h1>Тренировка ${plan.label}</h1><p>${plan.name} · ${plan.items.length} упражнений${reduced ? ' · разгрузочная неделя' : ''}</p>
    </div></section>
    <div class="grid">
      <section class="stack" aria-label="Упражнения">
        <div class="section-head"><h2>Упражнения</h2><div class="tabs" aria-label="Выбор тренировки">
          ${plans.map(({ label }, i) => `<button class="tab" data-plan="${i}" aria-pressed="${i === selectedPlan}">${label}</button>`).join('')}
        </div></div>
        ${prescription().map(exerciseCard).join('')}
        <button class="primary" data-finish ${done ? '' : 'disabled'}>Сохранить тренировку</button>
      </section>
      <aside class="side stack" aria-label="Сводка">
        <section class="card"><h2>Подходы</h2><strong id="count">${done} / ${total}</strong>
          <progress id="workout-progress" value="${done}" max="${total}" aria-label="Выполнено подходов"></progress></section>
        <section class="card"><h2>Эта неделя</h2><div class="days">${week()}</div>
          <span class="subtle">${scheduled ? 'По плану сегодня тренировка' : 'По плану сегодня отдых'}</span></section>
        <section class="card"><h2>Библиотека техники</h2>
          <div class="stack">${Object.entries(exercises).map(([id, info]) => `<button class="secondary" data-technique="${id}">${info.name}</button>`).join('')}</div>
          <p class="source" style="margin: 10px 0 0">Фото в обложке — Colossus Fitness · CC BY 3.0</p>
        </section>
      </aside>
    </div>`;
}
function history() {
  return sectionTitle('История', 'Сохранённые тренировки') + (state.history.length ? `<div class="stack">${[...state.history].reverse().map((entry) =>
    `<article class="card stack"><div class="split"><h2>Тренировка ${plans[entry.plan].label}</h2><span class="subtle">${dateLabel(entry.date)}</span></div>
    <ul class="log">${Object.entries(entry.reps).map(([id, values]) => `<li>${exercises[id].name} · ${values.join(' / ')} повт.</li>`).join('')}</ul></article>`).join('')}</div>`
    : '<p class="card subtle">Здесь появится первая сохранённая тренировка.</p>');
}
function chart(series, unit) {
  if (!series.length) return '<p class="subtle">Пока нет записей.</p>';
  const values = series.map(({ value }) => value);
  const min = Math.min(...values);
  const range = Math.max(...values) - min;
  const coords = values.map((value, i) => [12 + i * 276 / Math.max(1, values.length - 1), 85 - (range ? (value - min) / range * 68 : 34)]);
  return `<strong>${values.at(-1)} ${unit}</strong>
    <svg class="chart" viewBox="0 0 300 100" role="img" aria-label="${series.map(({ date, value }) => `${dateLabel(date)}: ${value} ${unit}`).join(', ')}">
      <path d="M12 85H288 M12 51H288 M12 17H288" stroke="#41463b" fill="none"/>
      <polyline points="${coords.map((coord) => coord.join(',')).join(' ')}" fill="none" stroke="#d3ff63" stroke-width="2.5"/>
      ${coords.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#d3ff63"/>`).join('')}
    </svg><div class="split subtle"><span>${dateLabel(series[0].date)}</span><span>${dateLabel(series.at(-1).date)}</span></div>`;
}
function progressPage() {
  const series = (field) => state.measures.filter((entry) => entry[field] != null).map((entry) => ({ date: entry.date, value: entry[field] }));
  const strength = Object.keys(exercises).map((id) => {
    const days = new Map();
    for (const entry of state.history) {
      if (entry.reps[id]?.length) days.set(entry.date, Math.max(days.get(entry.date) || 0, ...entry.reps[id]));
    }
    const entries = [...days].sort(([a], [b]) => a.localeCompare(b)).map(([date, value]) => ({ date, value }));
    return entries.length ? `<article class="card"><h2>${exercises[id].name}</h2><p class="subtle">Лучший подход за день</p>${chart(entries, 'повт.')}</article>` : '';
  }).join('');
  return sectionTitle('Прогресс', 'Замеры тела и результаты упражнений') + `<div class="stack">
    <form class="card" data-form="measure"><h2>Добавить замер</h2><div class="fields">
      <label>Дата<input type="date" name="date" value="${today()}" max="${today()}" required></label>
      <label>Вес, кг<input type="number" name="weight" min="1" max="500" step="0.1" inputmode="decimal"></label>
      <label>Талия, см<input type="number" name="waist" min="1" max="350" step="0.1" inputmode="decimal"></label>
    </div><button class="primary">Сохранить замер</button></form>
    <article class="card"><h2>Вес</h2>${chart(series('weight'), 'кг')}</article>
    <article class="card"><h2>Талия</h2>${chart(series('waist'), 'см')}</article>${strength}</div>`;
}
function foodPage() {
  const entries = state.food.filter(({ date }) => date === activeDate);
  const total = (name) => Math.round(entries.reduce((sum, entry) => sum + entry[name], 0) * 10) / 10;
  return sectionTitle('Питание', 'Дневник калорий и БЖУ') + `<div class="stack">
    <section class="card stack">
    <label>Дата дневника<input id="food-date" type="date" value="${activeDate}" max="${today()}"></label>
    <div><h2>${total('calories')} / 2400 ккал</h2><progress value="${Math.min(total('calories'), 2400)}" max="2400" aria-label="Калории за день"></progress>
      <p class="subtle">Белки ${total('protein')} г · Жиры ${total('fat')} г · Углеводы ${total('carbs')} г</p></div>
    <ul class="log">${entries.map((entry) => `<li class="split"><span>${html(entry.name)} · ${entry.calories} ккал</span><button class="secondary" data-delete-food="${entry.id}" aria-label="Удалить ${html(entry.name)}">Удалить</button></li>`).join('')}</ul></section>
    <form class="card" data-form="food"><h2>Добавить запись</h2>
      <label>Блюдо<input name="name" maxlength="100" required></label><div class="fields">
      ${[['calories', 'Калории'], ['protein', 'Белки, г'], ['fat', 'Жиры, г'], ['carbs', 'Углеводы, г']].map(([name, label]) =>
        `<label>${label}<input type="number" name="${name}" min="0" max="10000" step="0.1" inputmode="decimal" ${name === 'calories' ? 'required' : ''}></label>`).join('')}
      </div><button class="primary">Добавить</button></form></div>`;
}
const pages = { training, history, progress: progressPage, food: foodPage };
function render() {
  const hash = location.hash.slice(1);
  const page = Object.hasOwn(pages, hash) ? hash : 'training';
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === `#${page}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  view.innerHTML = pages[page]();
}
function setValue(id, details) {
  const current = state.drafts[draftId()] ||= {};
  current[id] = { ...current[id], ...details };
  save();
}
function updateSummary() {
  const { total, done } = summary();
  view.querySelector('#count').textContent = `${done} / ${total}`;
  view.querySelector('#workout-progress').value = done;
  view.querySelector('[data-finish]').disabled = !done;
}
function finish() {
  const reps = {};
  for (const [exercise, sets] of prescription()) {
    const values = Array.from({ length: sets }, (_, i) => draft()[`${exercise}:${i}`])
      .filter((item) => item?.done).map((item) => item.reps);
    if (values.length) reps[exercise] = values;
  }
  if (!Object.keys(reps).length) return;
  state.history.push({ plan: selectedPlan, date: today(), reps });
  delete state.drafts[draftId()];
  state.restUntil = 0;
  if (save()) announce('Тренировка сохранена');
  tick();
  location.hash = 'history';
}
function paintTechnique() {
  const item = exercises[technique.id];
  const [image, caption] = item.slides[technique.index];
  dialog.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">${item.name}</h2><button class="secondary" data-close aria-label="Закрыть">✕</button></div>
    <img class="slide" src="${photo(image)}" alt="${item.name}, кадр ${technique.index + 1}">
    <p>${caption}</p><p class="source"><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(item.source)}" target="_blank" rel="noopener">${item.credit}</a>${item.license ? ` · <a href="${item.license}" target="_blank" rel="noopener">Лицензия</a>` : ''}</p>
    ${item.slides.length > 1 ? `<div class="split"><button class="step" data-slide="-1" ${technique.index === 0 ? 'disabled' : ''}>Назад</button>
    <span aria-live="polite">${technique.index + 1} / ${item.slides.length}</span><button class="step" data-slide="1" ${technique.index === item.slides.length - 1 ? 'disabled' : ''}>Далее</button></div>` : ''}`;
  dialog.setAttribute('aria-labelledby', 'dialog-title');
}
function stepSlide(direction) {
  const index = technique.index + direction;
  if (index < 0 || index >= exercises[technique.id].slides.length) return;
  technique.index = index;
  paintTechnique();
  const next = dialog.querySelector(`[data-slide="${direction}"]:enabled`) || dialog.querySelector('[data-slide]:enabled');
  next?.focus();
}
function tick() {
  if (!state.restUntil) {
    rest.hidden = true;
    return;
  }
  const seconds = Math.max(0, Math.ceil((state.restUntil - Date.now()) / 1000));
  if (rest.hidden) {
    rest.innerHTML = '<span>Отдых <strong></strong></span><button class="secondary" id="skip-rest">Закрыть</button>';
    rest.hidden = false;
  }
  const label = seconds ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : 'Готово';
  const clock = rest.querySelector('strong');
  if (clock.textContent !== label) {
    clock.textContent = label;
    if (!seconds) announce('Отдых закончился');
  }
}
view.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.plan !== undefined) {
    selectedPlan = Number(button.dataset.plan);
    render();
    view.querySelector(`[data-plan="${selectedPlan}"]`).focus();
  }
  if (button.dataset.technique) {
    technique = { id: button.dataset.technique, index: 0 };
    paintTechnique();
    dialog.showModal();
  }
  if (button.dataset.set) {
    const id = button.dataset.set;
    const input = button.parentElement.querySelector('input');
    const done = button.getAttribute('aria-pressed') !== 'true';
    if (done && (!input.value || !input.checkValidity())) {
      input.reportValidity();
      input.focus();
      return;
    }
    if (done) state.restUntil = Date.now() + exercises[id.split(':')[0]].rest * 1000;
    setValue(id, { reps: input.value === '' ? Number(button.dataset.default) : Number(input.value), done });
    button.parentElement.classList.toggle('done', done);
    button.setAttribute('aria-pressed', String(done));
    updateSummary();
    tick();
  }
  if (button.hasAttribute('data-finish')) finish();
  if (button.dataset.deleteFood) {
    state.food = state.food.filter((entry) => entry.id !== button.dataset.deleteFood);
    if (save()) announce('Запись удалена');
    render();
  }
});
view.addEventListener('input', ({ target }) => {
  if (!target.dataset.reps || !target.value || !target.checkValidity()) return;
  setValue(target.dataset.reps, { reps: Number(target.value), done: target.closest('.set').classList.contains('done') });
});
view.addEventListener('change', ({ target }) => {
  if (target.id === 'food-date' && target.value && target.checkValidity()) {
    activeDate = target.value;
    render();
  }
  if (target.dataset.reps && (!target.value || !target.checkValidity())) {
    const fallback = target.parentElement.querySelector('button').dataset.default;
    target.value = draft()[target.dataset.reps]?.reps ?? fallback;
  }
});
view.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = new FormData(event.target);
  if (event.target.dataset.form === 'measure') {
    const date = values.get('date');
    const updates = {};
    for (const field of ['weight', 'waist']) {
      if (values.get(field)) updates[field] = Number(values.get(field));
    }
    if (!Object.keys(updates).length) {
      alert('Укажи вес или обхват талии.');
      return;
    }
    const existing = state.measures.find((entry) => entry.date === date);
    if (existing) Object.assign(existing, updates);
    else state.measures.push({ date, ...updates });
    state.measures.sort((a, b) => a.date.localeCompare(b.date));
  } else {
    const name = values.get('name').trim();
    if (!name) return;
    const entry = { id: crypto.randomUUID(), date: activeDate, name };
    for (const field of ['calories', 'protein', 'fat', 'carbs']) entry[field] = Number(values.get(field));
    state.food.push(entry);
  }
  if (save()) announce('Запись сохранена');
  render();
});
dialog.addEventListener('click', (event) => {
  if (event.target.closest('[data-close]')) dialog.close();
  const control = event.target.closest('[data-slide]');
  if (control) stepSlide(Number(control.dataset.slide));
});
dialog.addEventListener('keydown', (event) => {
  if (!technique || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  stepSlide(event.key === 'ArrowLeft' ? -1 : 1);
});
rest.addEventListener('click', ({ target }) => {
  if (target.id !== 'skip-rest') return;
  state.restUntil = 0;
  save();
  tick();
});
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
});
window.addEventListener('appinstalled', () => {
  install.hidden = true;
  installPrompt = undefined;
});
install.hidden = matchMedia('(display-mode: standalone)').matches || Boolean(navigator.standalone);
install.addEventListener('click', async () => {
  if (installPrompt) {
    const prompt = installPrompt;
    installPrompt = undefined;
    await prompt.prompt();
    return;
  }
  technique = undefined;
  dialog.innerHTML = '<div class="dialog-head"><h2 id="dialog-title">Установка</h2><button class="secondary" data-close aria-label="Закрыть">✕</button></div><p>В Safari на iPhone открой меню «Поделиться» и выбери «На экран Домой». На компьютере ищи «Установить приложение» в меню браузера.</p>';
  dialog.setAttribute('aria-labelledby', 'dialog-title');
  dialog.showModal();
});
window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
});
save();
render();
tick();
setInterval(tick, 250);
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch((error) => console.warn('Офлайн-режим недоступен', error));
}
