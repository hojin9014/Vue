import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// Vite 설정 파일입니다. 플러그인 등록과 경로 별칭(alias) 설정을 담당합니다.
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // `.vue` 단일 파일 컴포넌트를 브라우저에서 사용할 수 있게 처리합니다.
    vue(),
    // 개발 중 브라우저에서 Vue DevTools를 더 쉽게 사용할 수 있게 도와줍니다.
    vueDevTools(),
  ],
  resolve: {
    alias: {
      // `@`를 `src` 폴더의 짧은 별칭으로 등록합니다.
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
