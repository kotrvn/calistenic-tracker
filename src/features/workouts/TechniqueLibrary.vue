<script setup>
import { exercises } from './exercises.js';

const emit = defineEmits(['technique']);
</script>

<template>
  <header class="page-title"><h1>Библиотека техники</h1></header>
  <div class="card stack">
    <button v-for="(exercise, id) in exercises" :key="id" class="secondary" @click="emit('technique', id)">
      {{ exercise.name }}
    </button>
  </div>
</template>
