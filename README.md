# Ритм

Мобильный PWA-трекер калистеники на Vue 3. Программы А, Б и В чередуются через день от даты первого запуска. Подходы, история, замеры и дневник питания сохраняются в браузере. [Архитектура проекта](AGENTS.md) · [Фотографии и лицензии](public/images/technique/README.md).

## Локальный запуск

Понадобятся Node.js 24 и npm.

```sh
npm ci
npm run dev
```

Для проверки PWA выполните `npm run build` и `npm run preview`. После первой загрузки дождитесь установки service worker, затем отключите сеть и перезагрузите приложение. Версия кэша вычисляется при каждой сборке.

## GitHub Pages

Для сборки на GitHub в **Settings → Pages → Build and deployment → Source** выберите **GitHub Actions**. Workflow `Deploy GitHub Pages` публикует `dist/` после отправки изменений в `main`. Vite выставляет префикс `/calistenic-tracker/` при сборке в GitHub Actions.

На iPhone откройте опубликованный адрес в Safari и выберите **Поделиться → На экран «Домой»**. На Android используйте **Установить приложение** в браузере.
