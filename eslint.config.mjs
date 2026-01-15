// ESLint configuration for Nuxt 3
import { createConfigForNuxt } from '@nuxt/eslint-config/flat'

export default createConfigForNuxt({
  features: {
    stylistic: true
  }
}).append({
  rules: {
    'vue/multi-word-component-names': 'off',
    'vue/no-multiple-template-root': 'off',
    '@stylistic/comma-dangle': ['error', 'never'],
    '@stylistic/quotes': ['error', 'single'],
    '@stylistic/semi': ['error', 'never']
  }
})
