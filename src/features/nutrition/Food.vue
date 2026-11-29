<script setup>
import { computed, ref } from 'vue';
import { dateKey } from '../../shared/dates.js';
import { useNutrition } from './nutrition.store.js';

const nutrition = useNutrition();
const today = dateKey();
const date = ref(today);
const fields = { calories: 'Калории', protein: 'Белки, г', fat: 'Жиры, г', carbs: 'Углеводы, г' };
const entries = computed(() => nutrition.entriesFor(date.value));
const total = (name) => Math.round(entries.value.reduce((sum, entry) => sum + entry[name], 0) * 10) / 10;

function changeDate(event) {
  const input = event.target;
  if (input.value && input.checkValidity()) date.value = input.value;
  else input.value = date.value;
}
function record(event) {
  const values = new FormData(event.target);
  const name = values.get('name').trim();
  if (!name) return;
  const entry = { date: date.value, name };
  for (const field of Object.keys(fields)) entry[field] = Number(values.get(field));
  nutrition.add(entry);
  event.target.reset();
}
</script>

<template>
  <header class="page-title"><h1>Питание</h1><p class="subtle">Дневник калорий и БЖУ</p></header>
  <div class="stack">
    <section class="card stack">
      <label>Дата дневника<input type="date" :value="date" :max="today" required @change="changeDate"></label>
      <div><h2>{{ total('calories') }} / 2400 ккал</h2>
        <progress :value="Math.min(total('calories'), 2400)" max="2400" aria-label="Калории за день"></progress>
        <p class="subtle">Белки {{ total('protein') }} г · Жиры {{ total('fat') }} г · Углеводы {{ total('carbs') }} г</p>
      </div>
      <ul class="log"><li v-for="entry in entries" :key="entry.id" class="split">
        <span>{{ entry.name }} · {{ entry.calories }} ккал</span>
        <button class="secondary" :aria-label="`Удалить ${entry.name}`" @click="nutrition.remove(entry.id)">Удалить</button>
      </li></ul>
    </section>
    <form class="card" @submit.prevent="record"><h2>Добавить запись</h2>
      <label>Блюдо<input name="name" maxlength="100" required></label><div class="fields">
        <label v-for="(label, field) in fields" :key="field">{{ label }}
          <input type="number" :name="field" min="0" max="10000" step="0.1" inputmode="decimal" :required="field === 'calories'">
        </label>
      </div><button class="primary">Добавить</button>
    </form>
  </div>
</template>
