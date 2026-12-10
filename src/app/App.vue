<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useWorkouts } from '../features/workouts/workouts.store.js';
import TechniqueDialog from '../features/workouts/TechniqueDialog.vue';

const { storageError } = defineProps({ storageError: Boolean });
const workouts = useWorkouts();
const route = useRoute();
const modal = ref();
const now = ref(Date.now());
const seconds = computed(() => Math.max(0, Math.ceil((workouts.restUntil - now.value) / 1000)));
const time = computed(() => seconds.value
  ? `${Math.floor(seconds.value / 60)}:${String(seconds.value % 60).padStart(2, '0')}` : 'Готово');
const installed = ref(matchMedia('(display-mode: standalone)').matches || Boolean(navigator.standalone));
const viewport = window.visualViewport;
const keyboardOpen = ref(false);
let prompt;
let timer;

function updateKeyboardVisibility() {
  // The keyboard can shrink the visible viewport while fixed elements still use the layout viewport.
  keyboardOpen.value = Boolean(viewport && viewport.scale === 1 &&
    document.documentElement.clientHeight - viewport.height > 100);
}
function capturePrompt(event) {
  event.preventDefault();
  prompt = event;
}
function markInstalled() {
  installed.value = true;
  prompt = undefined;
}
async function install() {
  if (!prompt) {
    modal.value.openInstall();
    return;
  }
  const available = prompt;
  prompt = undefined;
  await available.prompt();
}
watch(() => workouts.restUntil, () => { now.value = Date.now(); }, { flush: 'sync' });
watch(() => route.name, () => modal.value?.close());
onMounted(() => {
  updateKeyboardVisibility();
  viewport?.addEventListener('resize', updateKeyboardVisibility);
  window.addEventListener('resize', updateKeyboardVisibility);
  timer = setInterval(() => {
    const current = Date.now();
    const deadline = workouts.restUntil;
    if (now.value < deadline && current >= deadline) navigator.vibrate?.([180, 90, 180]);
    now.value = current;
  }, 250);
  window.addEventListener('beforeinstallprompt', capturePrompt);
  window.addEventListener('appinstalled', markInstalled);
});
onUnmounted(() => {
  clearInterval(timer);
  viewport?.removeEventListener('resize', updateKeyboardVisibility);
  window.removeEventListener('resize', updateKeyboardVisibility);
  window.removeEventListener('beforeinstallprompt', capturePrompt);
  window.removeEventListener('appinstalled', markInstalled);
});
</script>

<template>
  <header class="top"><div class="bar">
    <RouterLink class="brand" :to="{ name: 'training' }"><span class="mark" aria-hidden="true">ϟ</span> РИТМ<span class="brand-dot">.</span></RouterLink>
    <nav :class="{ 'keyboard-open': keyboardOpen }" aria-label="Разделы">
      <RouterLink :to="{ name: 'training' }">Тренировка</RouterLink>
      <RouterLink :to="{ name: 'history' }">История</RouterLink>
      <RouterLink :to="{ name: 'technique' }">Техника</RouterLink>
    </nav>
    <button v-if="!installed" class="install secondary" @click="install">Установить</button>
  </div></header>
  <main>
    <p v-if="storageError" class="storage-error" role="alert">Не удалось сохранить данные на устройстве. Проверь настройки хранилища браузера.</p>
    <RouterView v-slot="{ Component }">
      <KeepAlive>
        <component :is="Component" @technique="modal.openExercise($event)" />
      </KeepAlive>
    </RouterView>
  </main>
  <aside v-if="workouts.restUntil" class="rest" :class="{ 'keyboard-open': keyboardOpen }" aria-label="Таймер отдыха">
    <span>Отдых <strong>{{ time }}</strong></span>
    <button class="secondary" @click="workouts.stopRest()">Закрыть</button>
  </aside>
  <span v-if="workouts.restUntil && !seconds" class="sr-only" role="status">Отдых закончился</span>
  <TechniqueDialog ref="modal" />
</template>
