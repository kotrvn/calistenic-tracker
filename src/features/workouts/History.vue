<script setup>
import { dateLabel } from '../../shared/dates.js';
import { exercises } from './exercises.js';
import { plans } from './plans.js';
import { useWorkouts } from './workouts.store.js';
const workouts = useWorkouts();
</script>

<template>
  <header class="page-title"><h1>История</h1><p class="subtle">Сохранённые тренировки</p></header>
  <div v-if="workouts.history.length" class="stack">
    <article v-for="(entry, i) in [...workouts.history].reverse()" :key="i" class="card stack">
      <div class="split"><h2>Тренировка {{ plans[entry.plan].label }}</h2><span class="subtle">{{ dateLabel(entry.date) }}</span></div>
      <ul class="log"><li v-for="(values, id) in entry.reps" :key="id">{{ exercises[id].name }} · {{ values.join(' / ') }} {{ exercises[id].unit === 'seconds' ? 'сек' : 'повт.' }}</li></ul>
    </article>
  </div>
  <p v-else class="card subtle">Здесь появится первая сохранённая тренировка.</p>
</template>
