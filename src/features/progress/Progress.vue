<script setup>
import { computed, ref } from 'vue';
import { dateKey } from '../../shared/dates.js';
import { exercises } from '../workouts/exercises.js';
import { useWorkouts } from '../workouts/workouts.store.js';
import { useMeasurements } from './measurements.store.js';
import ProgressChart from './ProgressChart.vue';

const workouts = useWorkouts();
const measurements = useMeasurements();
const today = dateKey();
const error = ref('');
const series = (field) => measurements.measures.filter((entry) => entry[field] != null)
  .map((entry) => ({ date: entry.date, value: entry[field] }));
const strength = computed(() => Object.keys(exercises).map((id) => {
  const days = new Map();
  for (const entry of workouts.history) {
    if (entry.reps[id]?.length) days.set(entry.date, Math.max(days.get(entry.date) || 0, ...entry.reps[id]));
  }
  const values = [...days].sort(([a], [b]) => a.localeCompare(b)).map(([date, value]) => ({ date, value }));
  return { id, values };
}).filter(({ values }) => values.length));

function record(event) {
  const values = new FormData(event.target);
  const updates = {};
  for (const field of ['weight', 'waist']) {
    if (values.get(field)) updates[field] = Number(values.get(field));
  }
  if (!Object.keys(updates).length) {
    error.value = 'Укажи вес или обхват талии.';
    return;
  }
  measurements.record(values.get('date'), updates);
  error.value = '';
  event.target.reset();
}
</script>

<template>
  <header class="page-title"><h1>Прогресс</h1><p class="subtle">Замеры тела и результаты упражнений</p></header>
  <div class="stack">
    <form class="card" @submit.prevent="record"><h2>Добавить замер</h2><div class="fields">
      <label>Дата<input type="date" name="date" :value="today" :max="today" required></label>
      <label>Вес, кг<input type="number" name="weight" min="1" max="500" step="0.1" inputmode="decimal"></label>
      <label>Талия, см<input type="number" name="waist" min="1" max="350" step="0.1" inputmode="decimal"></label>
    </div><p v-if="error" role="alert">{{ error }}</p><button class="primary">Сохранить замер</button></form>
    <article class="card"><h2>Вес</h2><ProgressChart :series="series('weight')" unit="кг" /></article>
    <article class="card"><h2>Талия</h2><ProgressChart :series="series('waist')" unit="см" /></article>
    <article v-for="{id, values} in strength" :key="id" class="card">
      <h2>{{ exercises[id].name }}</h2><p class="subtle">Лучший подход за день</p><ProgressChart :series="values"  :unit="exercises[id].unit === 'seconds' ? 'сек' : 'повт.'" />
    </article>
  </div>
</template>
