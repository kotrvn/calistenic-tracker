import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/calistenic-tracker/' : './',
  plugins: [vue()],
  build: { target: ['safari16', 'chrome108'] },
});
