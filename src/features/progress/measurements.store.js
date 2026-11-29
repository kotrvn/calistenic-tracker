import { defineStore } from 'pinia';

export const useMeasurements = defineStore('measurements', {
  state: () => ({ measures: [] }),
  actions: {
    record(date, values) {
      const existing = this.measures.find((entry) => entry.date === date);
      if (existing) Object.assign(existing, values);
      else this.measures.push({ date, ...values });
      this.measures.sort((a, b) => a.date.localeCompare(b.date));
    },
  },
});
