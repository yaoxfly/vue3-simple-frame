import { defineConfig, globalIgnores } from 'eslint/config'
import neostandard from 'neostandard'
import vue from 'eslint-plugin-vue'
import importX from 'eslint-plugin-import-x'
import tseslint from 'typescript-eslint'
import autoImports from './.eslintrc-auto-import.json' with { type: 'json' }

export default defineConfig(
  globalIgnores(['**/dist/', '**/.vscode/', '**/.idea/', '**/.husky/', '**/.local/', 'stats.html']),
  neostandard({
    ts: true,
    noJsx: true,
    files: ['**/*.jsx'],
    filesTs: ['**/*.vue'],
    env: ['browser'],
    globals: autoImports.globals
  }),
  {
    files: ['**/*.{ts,tsx,vue}'],
    extends: [tseslint.configs.recommended],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/no-unused-expressions': 'off'
    }
  },
  {
    files: ['**/*.vue'],
    extends: [vue.configs['flat/recommended']],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
    rules: {
      'vue/multi-word-component-names': 'off',
      'vue/comment-directive': 'off',
      'vue/no-parsing-error': ['error', {
        'x-invalid-end-tag': false,
        'missing-semicolon-after-character-reference': false
      }]
    }
  },
  {
    languageOptions: {
      ecmaVersion: 'latest',
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
    plugins: { 'import-x': importX },
    rules: {
      'import-x/export': 'error',
      'import-x/first': 'error',
      'import-x/no-absolute-path': 'error',
      'import-x/no-duplicates': 'error',
      'import-x/no-named-default': 'error',
      'import-x/no-webpack-loader-syntax': 'error',
      'no-debugger': 'off',
      'no-unused-vars': 'off',
      'no-useless-escape': 'off',
      'no-unused-expressions': ['error', { allowShortCircuit: true, allowTernary: true }]
    }
  }
)
