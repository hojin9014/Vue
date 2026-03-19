import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'

// ESLint의 flat config 형식으로 프로젝트 전체 규칙을 구성합니다.
export default defineConfig([
  {
    name: 'app/files-to-lint',
    // Vue SFC와 JS 계열 파일을 린트 대상으로 지정합니다.
    files: ['**/*.{vue,js,mjs,jsx}'],
  },

  // 빌드 산출물과 커버리지 폴더는 검사 대상에서 제외합니다.
  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  {
    languageOptions: {
      globals: {
        // 브라우저 환경의 전역 객체(window, document 등)를 미리 알려줍니다.
        ...globals.browser,
      },
    },
  },

  // 기본 JavaScript 추천 규칙을 적용합니다.
  js.configs.recommended,
  // Vue에서 자주 놓치기 쉬운 필수 규칙들을 적용합니다.
  ...pluginVue.configs['flat/essential'],

  // Oxlint 설정 파일이 있으면 그 규칙도 함께 반영합니다.
  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

  // Prettier와 충돌할 수 있는 포매팅 규칙은 비활성화합니다.
  skipFormatting,
])
