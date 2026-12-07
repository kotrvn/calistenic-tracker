import { dayNumber } from '../../shared/dates.js';
import { plans } from './plans.js';

export function daysSince(anchor, day) {
  return dayNumber(day) - dayNumber(anchor);
}

export function scheduledPlan(anchor, day) {
  const index = Math.floor(daysSince(anchor, day) / 2);
  return ((index % plans.length) + plans.length) % plans.length;
}

export function programWeek(anchor, day) {
  return Math.floor(Math.max(0, daysSince(anchor, day)) / 7) % 8 + 1;
}

function reducedSets(items) {
  const targets = items.map(({ sets }) => sets * 0.7);
  const counts = targets.map(Math.floor);
  const total = Math.round(targets.reduce((sum, value) => sum + value, 0));
  const remaining = total - counts.reduce((sum, value) => sum + value, 0);
  const priority = targets.map((value, index) => ({ index, remainder: value - counts[index] }))
    .sort((a, b) => b.remainder - a.remainder);
  for (const { index } of priority.slice(0, remaining)) counts[index] += 1;
  return counts;
}

export function prescribeWorkout(anchor, day, plan, history) {
  const deload = programWeek(anchor, day) === 4;
  const previous = history.filter((entry) => entry.plan === plan && entry.date < day).slice(-2);
  const latest = history.reduce((result, entry) =>
    entry.plan === plan && entry.date <= day && (!result || entry.date >= result.date) ? entry : result, null);
  const items = plans[plan].items;
  const counts = deload ? reducedSets(items) : items.map(({ sets }) => sets);
  return items.map((item, index) => {
    const { id, sets, min, max } = item;
    const completed = previous.length === 2 && previous.every((entry) => entry.reps[id]?.length >= sets);
    const step = item.unit === 'seconds' ? 5 : 1;
    const target = completed && !deload
      ? Math.max(min, Math.min(max, Math.min(...previous.flatMap((entry) => entry.reps[id])) + step))
      : min;
    const reps = Array.from({ length: counts[index] }, (_, set) => latest?.reps[id]?.[set] ?? target);
    return { ...item, sets: counts[index], reps };
  });
}
