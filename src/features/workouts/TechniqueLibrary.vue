<script setup>
import { techniqueLibrary, photo } from './exercises.js';

const emit = defineEmits(['technique']);
</script>

<template>
  <header class="page-title"><h1>Библиотека техники</h1></header>
  <div class="library">
    <button v-for="(exercise, id) in techniqueLibrary" :key="id" class="card technique-card" @click="emit('technique', id)">
      <img v-if="exercise.slides?.length" :src="photo(exercise.slides[0][0])"
        alt="" width="320" height="180" loading="lazy" draggable="false">
      <span class="technique-caption">
        <span><strong>{{ exercise.name }}</strong>
          <small>{{ exercise.note || (exercise.slides?.length ? 'Фототехника' : 'Инструкция') }}</small></span>
        <span class="chevron" aria-hidden="true">↗</span>
      </span>
    </button>
  </div>
</template>
