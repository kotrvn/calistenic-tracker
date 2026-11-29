<script setup>
import { computed } from 'vue';
import { dateLabel } from '../../shared/dates.js';
const props = defineProps({ series: { type: Array, required: true }, unit: { type: String, required: true } });
const coordinates = computed(() => {
  const values = props.series.map(({ value }) => value);
  const min = Math.min(...values);
  const range = Math.max(...values) - min;
  return values.map((value, i) => [12 + i * 276 / Math.max(1, values.length - 1), 85 - (range ? (value - min) / range * 68 : 34)]);
});
</script>

<template>
  <template v-if="series.length">
    <strong>{{ series.at(-1).value }} {{ unit }}</strong>
    <svg class="chart" viewBox="0 0 300 100" role="img" :aria-label="series.map(({date, value}) => `${dateLabel(date)}: ${value} ${unit}`).join(', ')">
      <path d="M12 85H288 M12 51H288 M12 17H288" stroke="#41463b" fill="none"/>
      <polyline :points="coordinates.map((point) => point.join(',')).join(' ')" fill="none" stroke="#d3ff63" stroke-width="2.5"/>
      <circle v-for="([x, y], i) in coordinates" :key="i" :cx="x" :cy="y" r="3.5" fill="#d3ff63"/>
    </svg><div class="split subtle"><span>{{ dateLabel(series[0].date) }}</span><span>{{ dateLabel(series.at(-1).date) }}</span></div>
  </template>
  <p v-else class="subtle">Пока нет записей.</p>
</template>
