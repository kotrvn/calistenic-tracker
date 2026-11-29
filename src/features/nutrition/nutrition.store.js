import { defineStore } from 'pinia';

export const useNutrition = defineStore('nutrition', {
  state: () => ({ food: [] }),
  getters: {
    entriesFor: (state) => (date) => state.food.filter((entry) => entry.date === date),
  },
  actions: {
    add(entry) {
      this.food.push({ ...entry, id: crypto.randomUUID() });
    },
    remove(id) {
      this.food = this.food.filter((entry) => entry.id !== id);
    },
  },
});
