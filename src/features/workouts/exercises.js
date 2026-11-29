export const exercises = {
  pull: {
    name: 'Подтягивания',
    source: 'Pull-ups_-_exercise_demonstration_video.webm', credit: 'FitnessScape · CC BY 3.0 · стоп-кадры',
    license: 'https://creativecommons.org/licenses/by/3.0/',
    slides: [
      ['pull-up-01-hang', 'Возьмись за перекладину прямым хватом и начни из контролируемого виса.'],
      ['pull-up-02-transition', 'На выдохе тяни локти вниз, удерживая корпус без раскачки.'],
      ['pull-up-03-top', 'Поднимись до уровня перекладины без запрокидывания головы. Плавно опустись на вдохе.'],
    ],
  },
  dip: {
    name: 'Отжимания на брусьях',
    source: 'Barbells,_Dumbbells,_Kettlebells,_Oh_My!_110823-M-ED643-008.jpg', credit: 'Cpl. Colby Brown · общественное достояние США',
    slides: [['dip-01-bent-arms', 'Начни в верхнем упоре. Сгибай руки до комфортной глубины и выжимай себя вверх. На фото показан вариант с дополнительным весом.']],
  },
  squat: {
    name: 'Присед с гирей',
    source: 'Kettlebell_Goblet_Squat.webm', credit: 'Taco Fleur · CC BY-SA 4.0 · кадрированные стоп-кадры',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
    slides: [
      ['goblet-squat-01-standing', 'Держи гирю у груди. Поставь ноги устойчиво, слегка разверни носки.'],
      ['goblet-squat-02-descent', 'Опускайся на вдохе. Колени направляй в сторону носков, стопы прижимай к полу.'],
      ['goblet-squat-03-bottom', 'Присядь до комфортной глубины и встань на выдохе, сохраняя гирю у груди.'],
    ],
  },
  row: {
    name: 'Австралийские подтягивания',
    source: 'Inverted_row.jpg', credit: 'Colossus Fitness · CC BY 3.0 · размер уменьшен',
    license: 'https://creativecommons.org/licenses/by/3.0/',
    slides: [['inverted-row-01-top', 'Упрись пятками в пол. Держи корпус ровным и подтягивай грудь к перекладине, затем плавно выпрями руки.']],
  },
  push: {
    name: 'Отжимания от пола',
    source: 'This_is_a_Pushup!_(6866901471).jpg', credit: 'artistmac · CC BY-SA 2.0 · JPEG из миниатюры',
    license: 'https://creativecommons.org/licenses/by-sa/2.0/',
    slides: [['push-up-01-plank', 'Поставь ладони примерно под плечами. Держи корпус ровно, сгибай локти под умеренным углом к корпусу и оттолкнись вверх.']],
  },
  bellPush: {
    name: 'Отжимания на рукояти гири',
    source: 'Interval_Push-ups.webm', credit: 'Taco Fleur · CC BY-SA 4.0 · кадрированные стоп-кадры',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
    slides: [
      ['kettlebell-push-up-01-plank', 'Возьмись за рукоять устойчивой гири и выпрями корпус в упоре.'],
      ['kettlebell-push-up-02-descent', 'Опускайся плавно, контролируя опору и положение локтей.'],
      ['kettlebell-push-up-03-bottom', 'Из комфортной нижней точки вернись в упор на выдохе.'],
    ],
  },
};

Object.assign(exercises, {
  slowPull: { ...exercises.pull, name: 'Медленные подтягивания' },
  pauseDip: { ...exercises.dip, name: 'Брусья с паузой' },
  chinUp: { name: 'Подтягивания обратным хватом', instruction: 'Возьмись за перекладину ладонями к себе. Подтянись без раскачивания и плавно опустись.' },
  barSit: { name: 'Уголок на брусьях', unit: 'seconds', instruction: 'Выйди в упор. Опусти плечи и удерживай прямые ноги перед собой.' },
  sidePlank: {
    name: 'Боковая планка', unit: 'seconds',
    sourceUrl: 'https://www.mens-ex.jp/archives/1089373', credit: 'MEN’S EX ONLINE',
    slides: [
      ['side-plank-01-setup', 'Ляг на бок и поставь локоть под плечом.'],
      ['side-plank-02-hold', 'Подними таз и удерживай корпус на одной линии. Повтори на другой стороне.'],
    ],
  },
  splitSquat: { name: 'Болгарские сплит-приседания', instruction: 'Поставь заднюю стопу на устойчивую опору. Опустись, сгибая переднюю ногу, затем вернись в стойку. Повтори на другую ногу.' },
  pikePush: {
    name: 'Отжимания уголком (Pike Push-ups)',
    sourceUrl: 'https://www.coachweb.com/fitness/shoulder-exercises/pike-push-up', credit: 'Coach',
    slides: [['pike-push-up-01-movement', 'Подними таз. Направляй голову вперёд и вниз, сгибая руки, затем вернись в упор.']],
  },
  legRaise: { name: 'Подъём ног в висе', instruction: 'Поднимай ноги, подкручивая таз. Плавно опускай их, избегая раскачивания.' },
  hollowHold: {
    name: 'Hollow Body Hold', unit: 'seconds',
    sourceUrl: 'https://www.onepeloton.com/blog/hollow-hold', credit: 'Peloton',
    slides: [
      ['hollow-hold-01-bent-knees', 'Для облегчённого варианта согни колени. Поясница остаётся прижатой к полу.', {
        sourceUrl: 'https://annajonasson.sporthalsa.se/2021/05/28/film-hur-du-skalar-en-hollow-hold-grym-coreovning-i-4-nivaer/',
        credit: 'Anna Jonasson',
      }],
      ['hollow-hold-02-extended', 'Для полного варианта вытяни руки и ноги, сохраняя положение поясницы.'],
    ],
  },
  rdl: { name: 'Румынская тяга с гирей', instruction: 'Слегка согни колени, отведи таз назад и опусти гирю близко к ногам. Сохраняй нейтральную спину.' },
  floorSit: { name: 'Уголок на полу или упорах', unit: 'seconds', instruction: 'Упрись ладонями в пол или упоры и удерживай ноги впереди. Не поднимай плечи к ушам.' },
  diagonalKnees: {
    name: 'Диагональные подъёмы коленей',
    sourceUrl: 'https://www.fabrykasily.pl/atlas-cwiczen/brzuch/unoszenie-kolan-na-skos-w-zwisie-na-drazku', credit: 'Fabryka Siły',
    slides: [['diagonal-knees-01-raise', 'Из виса поднимай колени по диагонали, подкручивая таз. Чередуй стороны без раскачивания.']],
  },
  suitcaseHold: {
    name: 'Удержание гири (Suitcase Hold)', unit: 'seconds',
    sourceUrl: 'https://barbend.com/kettlebell-moves-strength-stability/', credit: 'BarBend',
    slides: [['suitcase-hold-01-stance', 'Положение корпуса как при переносе гири на фото. Для удержания стой на месте, держи корпус вертикально и затем поменяй руку.']],
  },
});

export const photo = (name) => `${import.meta.env.BASE_URL}images/technique/${name}.jpg`;
