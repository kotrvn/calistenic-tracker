const item = (id, sets, min, max, rest, options = {}) => ({
  id, sets, min, max, rest, unit: 'reps', ...options,
});

export const kettlebellWeights = [8, 16, 24, 32];

export const plans = [
  {
    label: 'А', cover: 'cover-a.jpg', name: 'Тяжёлая · силовая',
    items: [
      item('pull', 4, 6, 7, 180, { cue: 'Прямой хват чуть шире плеч, без раскачивания.' }),
      item('dip', 4, 12, 14, 180),
      item('squat', 3, 10, 12, 120, { kettlebell: 16, cue: 'Держи гирю у груди.' }),
      item('row', 3, 10, 12, 90, { cue: 'Ноги на возвышении, пауза 1 сек вверху.' }),
      item('push', 3, 12, 15, 90),
      item('barSit', 2, 15, 20, 60, { unit: 'seconds' }),
      item('sidePlank', 2, 30, 45, 60, { unit: 'seconds', side: 'сторону' }),
    ],
  },
  {
    label: 'Б', cover: 'cover-b.jpg', name: 'Техническая · плечи',
    cue: 'Оставляй 2–3 повторения в запасе.',
    items: [
      item('slowPull', 3, 4, 5, 120, { cue: '1 сек вверх, 3 сек вниз.' }),
      item('pauseDip', 3, 8, 10, 120, { cue: 'Пауза 1 сек в нижней комфортной точке.' }),
      item('splitSquat', 3, 8, 10, 90, { side: 'ногу', kettlebell: 16, cue: 'Можно выполнять без гири.' }),
      item('row', 3, 12, 15, 90, { cue: 'Обычное положение ног.' }),
      item('pikePush', 3, 8, 12, 90),
      item('legRaise', 3, 6, 8, 60),
      item('hollowHold', 2, 20, 40, 60, { unit: 'seconds' }),
    ],
  },
  {
    label: 'В', cover: 'cover-c.jpg', name: 'Объёмная',
    items: [
      item('chinUp', 3, 5, 6, 120, { cue: 'Можно чередовать прямой и обратный хват.' }),
      item('dip', 3, 10, 12, 120, { cue: 'Равномерный темп.' }),
      item('rdl', 3, 15, 20, 90, { kettlebell: 16 }),
      item('row', 3, 12, 15, 0, { cue: 'Суперсет 1/2. Сразу переходи к отжиманиям с тем же номером подхода.' }),
      item('push', 3, 15, 18, 120, { cue: 'Суперсет 2/2. После отдыха начни следующий круг с подтягиваний.' }),
      item('floorSit', 2, 15, 25, 60, { unit: 'seconds', cue: 'На полу или упорах.' }),
      item('diagonalKnees', 2, 8, 12, 60, { side: 'сторону' }),
      item('suitcaseHold', 2, 30, 45, 60, { unit: 'seconds', side: 'руку', kettlebell: 16 }),
    ],
  },
];

export function rangeLabel({ min, max, unit, side }) {
  return `${min}–${max} ${unit === 'seconds' ? 'сек' : 'повт.'}${side ? ` на каждую ${side}` : ''}`;
}
