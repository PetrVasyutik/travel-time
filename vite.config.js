import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  // eslint-disable-next-line no-undef
  base: process.env.GITHUB_REPOSITORY
    // eslint-disable-next-line no-undef
    ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
    // eslint-disable-next-line no-undef
    : process.env.BASE_URL || '/',
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    host: '0.0.0.0',
    port: 8080,
    strictPort: true,
    open: '/',
    cors: true,
  },
})
