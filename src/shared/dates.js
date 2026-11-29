export const dateKey = (date = new Date()) => [date.getFullYear(), date.getMonth() + 1, date.getDate()]
  .map((part, index) => String(part).padStart(index ? 2 : 4, '0')).join('-');
export const parseDate = (value) => new Date(`${value}T12:00:00`);
export const dayNumber = (value) => Date.parse(`${value}T00:00:00Z`) / 86400000;
export const dateLabel = (value, options = { day: 'numeric', month: 'long' }) =>
  new Intl.DateTimeFormat('ru', options).format(parseDate(value));
