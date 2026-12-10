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
      <ul class="log"><li v-for="(values, id) in entry.reps" :key="id" class="split">
        <span>{{ exercises[id].name }}</span>
        <strong class="result">{{ values.join(' / ') }} {{ exercises[id].unit === 'seconds' ? 'сек' : 'повт.' }}</strong>
      </li></ul>
    </article>
  </div>
  <section v-else class="card empty">
    <h2>Ещё нет тренировок</h2>
    <RouterLink class="primary" :to="{ name: 'training' }">К тренировке</RouterLink>
  </section>
</template>
