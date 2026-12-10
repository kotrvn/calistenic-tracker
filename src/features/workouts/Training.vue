<script setup>
import { computed, onActivated, ref } from 'vue';
import { useRouter } from 'vue-router';
import { dateKey, dateLabel, parseDate } from '../../shared/dates.js';
import { exercises, photo } from './exercises.js';
import { programWeek } from './schedule.js';
import { kettlebellWeights, plans, rangeLabel } from './plans.js';
import { useWorkouts } from './workouts.store.js';

const emit = defineEmits(['technique']);
const workouts = useWorkouts();
const router = useRouter();
const day = ref(dateKey());
const selected = ref(workouts.planFor(day.value));
const coverDirectory = `${import.meta.env.BASE_URL}images/covers/`;
const plan = computed(() => plans[selected.value]);
const items = computed(() => workouts.prescription(day.value, selected.value));
const draftId = computed(() => `${day.value}:${selected.value}`);
const activeDraft = computed(() => workouts.drafts[draftId.value]);
const started = computed(() => Boolean(activeDraft.value));
const draft = computed(() => activeDraft.value || {});
const total = computed(() => items.value.reduce((sum, { sets }) => sum + sets, 0));
const done = computed(() => items.value.reduce((sum, { id, sets }) =>
  sum + Array.from({ length: sets }, (_, i) => draft.value[`${id}:${i}`]?.done).filter(Boolean).length, 0));
const weekFocus = ['Адаптация к новым упражнениям', 'Увеличение повторений', 'Выход к верхней границе повторений',
  'Разгрузка · примерно на 30% меньше подходов', 'Возвращение к полной нагрузке', 'Усложнение упражнений',
  'Рост силовых показателей', 'Оценка результатов и восстановления'];
const currentWeek = computed(() => programWeek(workouts.anchor, day.value));
const reduced = computed(() => items.value.some(({ sets }, i) => sets < plan.value.items[i].sets));
const week = computed(() => {
  const monday = parseDate(day.value);
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    const value = dateKey(date);
    const scheduled = workouts.offset(value) >= 0 && workouts.offset(value) % 2 === 0;
    const completed = workouts.history.some((entry) => entry.date === value);
    const label = completed ? ', завершено' : scheduled ? `, тренировка ${plans[workouts.planFor(value)].label}` : '';
    return { value, scheduled, completed, date: date.getDate(), weekday: dateLabel(value, { weekday: 'short' }), label: dateLabel(value) + label };
  });
});

onActivated(() => {
  const current = dateKey();
  if (day.value !== current) {
    day.value = current;
    selected.value = workouts.planFor(current);
  }
});
function updateReps(event, id) {
  const input = event.target;
  if (input.value !== '' && input.checkValidity()) {
    workouts.updateSet(draftId.value, id, { reps: Number(input.value), done: draft.value[id]?.done || false });
  }
}
function resetInvalid(event, id, fallback) {
  const input = event.target;
  if (input.value === '' || !input.checkValidity()) input.value = draft.value[id]?.reps ?? fallback;
}
function toggleSet(id, fallback, rest) {
  const current = draft.value[id];
  const checked = !current?.done;
  workouts.updateSet(draftId.value, id, { reps: current?.reps ?? fallback, done: checked }, checked ? rest : null);
}
function finish() {
  const reps = {};
  for (const { id, sets } of items.value) {
    const values = Array.from({ length: sets }, (_, i) => draft.value[`${id}:${i}`])
      .filter((item) => item?.done).map((item) => item.reps);
    if (values.length) reps[id] = values;
  }
  if (!Object.keys(reps).length) return;
  workouts.finish(day.value, selected.value, reps);
  router.push({ name: 'history' });
}
</script>

<template>
  <section class="hero" :style="{ '--cover': `url(${coverDirectory}${plan.cover})` }">
    <div class="hero-content">
      <span class="kicker">{{ dateLabel(day, { weekday: 'long', day: 'numeric', month: 'long' }) }}</span>
      <h1>Тренировка {{ plan.label }}</h1>
      <p>{{ plan.name }} · Неделя {{ currentWeek }} из 8<span v-if="reduced"> · разгрузка</span></p>
      <div class="hero-controls">
        <div class="tabs" role="group" aria-label="Выбор тренировки">
          <button v-for="(option, i) in plans" :key="option.label" class="tab" :aria-pressed="i === selected" @click="selected = i">{{ option.label }}</button>
        </div>
        <button v-if="!started" class="primary" @click="workouts.start(draftId)">Начать тренировку</button>
        <div v-else class="session-progress">
          <span>Подходы <strong>{{ done }} / {{ total }}</strong></span>
          <progress :value="done" :max="total" aria-label="Выполнено подходов"></progress>
        </div>
      </div>
    </div>
  </section>
  <div class="grid">
    <section class="stack" aria-label="Упражнения">
      <div class="section-head"><h2>Упражнения</h2><span class="subtle">{{ items.length }} в плане</span></div>
      <p class="subtle warmup"><strong>Разминка 7–10 мин</strong> · суставная гимнастика, плечи и кисти, лопаточные подтягивания, лёгкие приседания.</p>
      <p v-if="plan.cue" class="subtle">{{ plan.cue }}</p>
      <article v-for="{ id, sets, reps, min, max, unit, side, rest, cue, kettlebell } in items" :key="id" class="card">
        <button class="exercise-head" @click="emit('technique', id)">
          <img v-if="exercises[id].slides?.length" :src="photo(exercises[id].slides[0][0])" alt="" width="72" height="58" draggable="false">
          <span><strong>{{ exercises[id].name }}</strong>
            <small>{{ sets }} × {{ rangeLabel({ min, max, unit, side }) }} · {{ rest ? `отдых ${rest} сек` : 'без отдыха' }}</small></span>
          <span class="chevron" aria-hidden="true">↗</span>
        </button>
        <p v-if="cue" class="subtle">{{ cue }}</p>
        <label v-if="kettlebell" class="kettlebell-weight">
          Вес гири
          <select :value="workouts.weights[id] ?? kettlebell" :aria-label="`Вес гири: ${exercises[id].name}`"
            @change="workouts.setWeight(id, Number($event.target.value))">
            <option v-for="weight in kettlebellWeights" :key="weight" :value="weight">{{ weight }} кг</option>
          </select>
        </label>
        <div v-if="started" class="sets">
          <div v-for="n in sets" :key="n" class="set" :class="{ done: draft[`${id}:${n - 1}`]?.done }">
            <input type="number" min="0" max="999" required inputmode="numeric" :value="draft[`${id}:${n - 1}`]?.reps ?? reps[n - 1]"
              :aria-label="`${exercises[id].name}, ${unit === 'seconds' ? 'секунды' : 'повторения'} в подходе ${n}`" @input="updateReps($event, `${id}:${n - 1}`)"
              @blur="resetInvalid($event, `${id}:${n - 1}`, reps[n - 1])">
            <button :aria-pressed="Boolean(draft[`${id}:${n - 1}`]?.done)" :aria-label="`${exercises[id].name}, отметить подход ${n}`"
              @click="toggleSet(`${id}:${n - 1}`, reps[n - 1], rest)">✓</button>
          </div>
        </div>
      </article>
      <button v-if="started" class="primary" :disabled="!done" @click="finish">Сохранить тренировку</button>
    </section>
    <aside class="side stack" aria-label="Сводка">
      <section class="card"><h2>Эта неделя</h2><p class="subtle">{{ weekFocus[currentWeek - 1] }}</p><div class="days">
        <div v-for="entry in week" :key="entry.value" class="day" :class="{ today: entry.value === day, scheduled: entry.scheduled }">
          {{ entry.weekday }}<b :aria-label="entry.label">{{ entry.completed ? '✓' : entry.date }}</b>
        </div>
      </div><span class="subtle">{{ workouts.offset(day) % 2 === 0 ? 'По плану сегодня тренировка' : 'По плану сегодня отдых' }}</span></section>
    </aside>
  </div>
</template>
