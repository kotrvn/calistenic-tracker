<script setup>
import { computed, nextTick, ref } from 'vue';
import { exercises, photo } from './exercises.js';

const modal = ref();
const exercise = ref(null);
const index = ref(0);
const slide = computed(() => exercise.value?.slides?.[index.value]);
const credit = computed(() => slide.value?.[2] ?? exercise.value);
const sourceUrl = computed(() => credit.value?.sourceUrl ||
  (credit.value?.source ? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(credit.value.source)}` : ''));
let trigger;

async function open(item) {
  trigger = document.activeElement;
  exercise.value = item;
  index.value = 0;
  await nextTick();
  if (!modal.value.open) modal.value.showModal();
}
function close() {
  modal.value?.close();
}
function step(direction) {
  if (!exercise.value?.slides) return;
  const next = index.value + direction;
  if (next >= 0 && next < exercise.value.slides.length) index.value = next;
}
defineExpose({ openExercise: (id) => open(exercises[id]), openInstall: () => open(null), close });
</script>

<template>
  <dialog ref="modal" aria-labelledby="dialog-title" @close="trigger?.focus()"
    @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)">
    <div class="dialog-head">
      <h2 id="dialog-title">{{ exercise?.name || 'Установка' }}</h2>
      <button class="secondary" aria-label="Закрыть" autofocus @click="close">✕</button>
    </div>
    <template v-if="exercise && slide">
      <img class="slide" :src="photo(slide[0])" :alt="`${exercise.name}, кадр ${index + 1}`" draggable="false">
      <p>{{ slide[1] }}</p>
      <p v-if="sourceUrl" class="source">
        <a :href="sourceUrl" target="_blank" rel="noopener">{{ credit.credit }}</a>
        <template v-if="credit.license"> · <a :href="credit.license" target="_blank" rel="noopener">Лицензия</a></template>
      </p>
      <div v-if="exercise.slides.length > 1" class="split">
        <button class="step" :disabled="index === 0" @click="step(-1)">Назад</button>
        <span aria-live="polite">{{ index + 1 }} / {{ exercise.slides.length }}</span>
        <button class="step" :disabled="index === exercise.slides.length - 1" @click="step(1)">Далее</button>
      </div>
    </template>
    <p v-else-if="exercise">{{ exercise.instruction }}</p>
    <p v-else>В Safari на iPhone открой меню «Поделиться» и выбери «На экран Домой». На Android и на компьютере ищи «Установить приложение» в меню браузера.</p>
  </dialog>
</template>
