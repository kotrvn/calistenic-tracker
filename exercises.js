export const exercises = {
  pull: {
    name: 'Подтягивания', rest: 120,
    source: 'Pull-ups_-_exercise_demonstration_video.webm', credit: 'FitnessScape · CC BY 3.0 · стоп-кадры',
    license: 'https://creativecommons.org/licenses/by/3.0/',
    slides: [
      ['pull-up-01-hang', 'Возьмись за перекладину прямым хватом и начни из контролируемого виса.'],
      ['pull-up-02-transition', 'На выдохе тяни локти вниз, удерживая корпус без раскачки.'],
      ['pull-up-03-top', 'Поднимись до уровня перекладины без запрокидывания головы. Плавно опустись на вдохе.'],
    ],
  },
  dip: {
    name: 'Отжимания на брусьях', rest: 120,
    source: 'Barbells,_Dumbbells,_Kettlebells,_Oh_My!_110823-M-ED643-008.jpg', credit: 'Cpl. Colby Brown · общественное достояние США',
    slides: [['dip-01-bent-arms', 'Начни в верхнем упоре. Сгибай руки до комфортной глубины и выжимай себя вверх. На фото показан вариант с дополнительным весом.']],
  },
  squat: {
    name: 'Присед с гирей', rest: 90,
    source: 'Kettlebell_Goblet_Squat.webm', credit: 'Taco Fleur · CC BY-SA 4.0 · кадрированные стоп-кадры',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
    slides: [
      ['goblet-squat-01-standing', 'Держи гирю у груди. Поставь ноги устойчиво, слегка разверни носки.'],
      ['goblet-squat-02-descent', 'Опускайся на вдохе. Колени направляй в сторону носков, стопы прижимай к полу.'],
      ['goblet-squat-03-bottom', 'Присядь до комфортной глубины и встань на выдохе, сохраняя гирю у груди.'],
    ],
  },
  row: {
    name: 'Австралийские подтягивания', rest: 75,
    source: 'Inverted_row.jpg', credit: 'Colossus Fitness · CC BY 3.0 · размер уменьшен',
    license: 'https://creativecommons.org/licenses/by/3.0/',
    slides: [['inverted-row-01-top', 'Упрись пятками в пол. Держи корпус ровным и подтягивай грудь к перекладине, затем плавно выпрями руки.']],
  },
  push: {
    name: 'Отжимания от пола', rest: 75,
    source: 'This_is_a_Pushup!_(6866901471).jpg', credit: 'artistmac · CC BY-SA 2.0 · JPEG из миниатюры',
    license: 'https://creativecommons.org/licenses/by-sa/2.0/',
    slides: [['push-up-01-plank', 'Поставь ладони примерно под плечами. Держи корпус ровно, сгибай локти под умеренным углом к корпусу и оттолкнись вверх.']],
  },
  bellPush: {
    name: 'Отжимания на рукояти гири', rest: 75,
    source: 'Interval_Push-ups.webm', credit: 'Taco Fleur · CC BY-SA 4.0 · кадрированные стоп-кадры',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
    slides: [
      ['kettlebell-push-up-01-plank', 'Возьмись за рукоять устойчивой гири и выпрями корпус в упоре.'],
      ['kettlebell-push-up-02-descent', 'Опускайся плавно, контролируя опору и положение локтей.'],
      ['kettlebell-push-up-03-bottom', 'Из комфортной нижней точки вернись в упор на выдохе.'],
    ],
  },
};

export const plans = [
  { label: 'А', name: 'Силовая база', items: [['pull', 3, 6], ['dip', 3, 8], ['squat', 3, 10], ['row', 3, 10], ['push', 3, 12]] },
  { label: 'Б', name: 'Объём и контроль', items: [['row', 4, 10], ['push', 4, 12], ['squat', 3, 12], ['pull', 3, 5]] },
  { label: 'В', name: 'Контроль движения', items: [['pull', 3, 6], ['dip', 3, 8], ['squat', 4, 8], ['bellPush', 3, 8], ['row', 3, 8]] },
];
export const photo = (name) => `./images/technique/${name}.jpg`;
