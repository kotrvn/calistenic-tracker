import { ref, watch } from 'vue';

export const STORAGE_KEY = 'ritm-workout-v1';

export function connectPersistence(fields, getStorage = () => localStorage) {
  const error = ref(false);
  const legacy = { measures: [], food: [] };
  function persistedState() {
    return {
      ...legacy,
      ...Object.fromEntries(fields.flatMap(([store, keys]) =>
        keys.map((key) => [key, store.$state[key]]))),
    };
  }

  try {
    const saved = JSON.parse(getStorage().getItem(STORAGE_KEY) || '{}');
    if (saved && typeof saved === 'object') {
      for (const key of Object.keys(legacy)) {
        if (Object.hasOwn(saved, key)) legacy[key] = saved[key];
      }
      for (const [store, keys] of fields) {
        store.$patch(Object.fromEntries(keys.filter((key) => Object.hasOwn(saved, key))
          .map((key) => [key, saved[key]])));
      }
    }
  } catch (cause) {
    console.warn('Не удалось загрузить данные', cause);
  }

  watch(persistedState, (state) => {
    try {
      getStorage().setItem(STORAGE_KEY, JSON.stringify(state));
      error.value = false;
    } catch (cause) {
      error.value = true;
      console.warn('Не удалось сохранить данные', cause);
    }
  }, { deep: true, immediate: true });

  return error;
}
