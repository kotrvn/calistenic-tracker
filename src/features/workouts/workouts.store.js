import { defineStore } from 'pinia';
import { dateKey } from '../../shared/dates.js';
import { kettlebellWeights } from './plans.js';
import { daysSince, prescribeWorkout, scheduledPlan } from './schedule.js';

export const useWorkouts = defineStore('workouts', {
  state: () => ({ anchor: dateKey(), drafts: {}, history: [], restUntil: 0, weights: {} }),
  getters: {
    offset: (state) => (day) => daysSince(state.anchor, day),
    planFor: (state) => (day) => scheduledPlan(state.anchor, day),
    prescription: (state) => (day, plan) => prescribeWorkout(state.anchor, day, plan, state.history),
  },
  actions: {
    setWeight(id, weight) {
      if (kettlebellWeights.includes(weight)) this.weights[id] = weight;
    },
    start(draftId) {
      this.drafts[draftId] ||= {};
    },
    updateSet(draftId, id, values, restSeconds = null) {
      this.$patch((state) => {
        const draft = state.drafts[draftId] ||= {};
        draft[id] = { ...draft[id], ...values };
        if (restSeconds !== null) state.restUntil = restSeconds > 0 ? Date.now() + restSeconds * 1000 : 0;
      });
    },
    finish(day, plan, reps) {
      this.$patch((state) => {
        state.history.push({ date: day, plan, reps });
        delete state.drafts[`${day}:${plan}`];
        state.restUntil = 0;
      });
    },
    stopRest() {
      this.restUntil = 0;
    },
  },
});
