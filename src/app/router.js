import { createRouter, createWebHashHistory } from 'vue-router';

const sections = {
  training: () => import('../features/workouts/Training.vue'),
  history: () => import('../features/workouts/History.vue'),
  technique: () => import('../features/workouts/TechniqueLibrary.vue'),
  progress: () => import('../features/progress/Progress.vue'),
  food: () => import('../features/nutrition/Food.vue'),
};

export function createAppRouter() {
  const legacyHash = location.hash.slice(1);
  if (Object.hasOwn(sections, legacyHash)) history.replaceState(history.state, '', `#/${legacyHash}`);

  return createRouter({
    history: createWebHashHistory(),
    routes: [
      ...Object.entries(sections).map(([name, component]) => ({ path: `/${name}`, name, component })),
      { path: '/:pathMatch(.*)*', redirect: { name: 'training' } },
    ],
    scrollBehavior: (_to, _from, position) => position || { top: 0 },
  });
}
