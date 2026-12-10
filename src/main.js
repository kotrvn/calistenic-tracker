import { createApp, h } from 'vue';
import { createPinia } from 'pinia';
import App from './app/App.vue';
import { createAppRouter } from './app/router.js';
import { connectPersistence } from './app/persistence.js';
import { registerOfflineWorker } from './app/platform.js';
import { useWorkouts } from './features/workouts/workouts.store.js';
import './app/style.css';

const pinia = createPinia();
const storageError = connectPersistence([
  [useWorkouts(pinia), ['anchor', 'drafts', 'history', 'restUntil', 'weights']],
]);
const router = createAppRouter();

createApp({ render: () => h(App, { storageError: storageError.value }) })
  .use(pinia).use(router).mount('#app');
registerOfflineWorker();
