import { defineConfig, presetWind3 } from 'unocss'
import presetRemToPx from '@unocss/preset-rem-to-px'

// 数字尺寸直接对应设计稿 px，命名尺寸中的 rem 由 presetRemToPx 转为 px。
const pixelSize = /((?:^|:)-?(?:(?:m|p)[xytrblse]?|(?:min-|max-)?[wh]|size|gap(?:-[xy])?|space-[xy]|leading|(?:translate|inset)(?:-[xy])?|top|right|bottom|left|basis|rounded(?:-[trblse]{1,2})?|text|indent|tracking)-)(\d+(?:\.\d+)?)$/

const spacing = {
  0: '0',
  4: '4px',
  8: '8px',
  12: '12px',
  16: '16px',
  20: '20px',
  24: '24px',
  32: '32px',
  40: '40px',
  500: '500px'
}

export default defineConfig({
  presets: [presetWind3(), presetRemToPx()],
  preprocess: matcher => matcher.replace(pixelSize, '$1$2px'),
  content: {
    filesystem: [
      './index.html',
      './src/**/*.{vue,js,ts,jsx,tsx}'
    ]
  },
  theme: {
    colors: {
      primary: 'var(--color-primary)',
      'primary-10': 'var(--color-primary-10)',
      'primary-20': 'var(--color-primary-20)',
      'primary-30': 'var(--color-primary-30)',
      'primary-40': 'var(--color-primary-40)',
      'primary-50': 'var(--color-primary-50)',
      'primary-60': 'var(--color-primary-60)',
      'primary-70': 'var(--color-primary-70)',
      'primary-80': 'var(--color-primary-80)',
      'primary-90': 'var(--color-primary-90)'
    },
    fontSize: {
      small: ['var(--font-size-small)', '16px'], // 辅助
      base: ['var(--font-size-base)', '20px'], // 正文
      medium: ['var(--font-size-medium)', '24px'], // 小标题
      large: ['var(--font-size-large)', '28px'], // 标题
      'extra-large': ['var(--font-size-extra-large)', '30px'] // 主标题
    },
    textColor: {
      primary: 'var(--color-text-primary)',
      regular: 'var(--color-text-regular)',
      secondary: 'var(--color-text-secondary)',
      placeholder: 'var(--color-text-placeholder)',
      theme: 'var(--color-primary)',
      danger: 'var(--color-danger)'
    },
    spacing,
    width: spacing,
    height: spacing,
    minWidth: spacing,
    minHeight: spacing,
    maxWidth: spacing,
    maxHeight: spacing,
    lineHeight: spacing,
    borderRadius: {
      none: '0',
      sm: '4px',
      DEFAULT: '8px',
      md: '16px',
      lg: '24px',
      large: '32px'
    },
    borderColor: {
      base: 'var(--border-color-base)',
      light: 'var(--border-color-light)',
      lighter: 'var(--border-color-lighter)',
      'extra-light': 'var(--border-color-extra-light)'
    },
    container: {
      padding: '20px'
    }
  }
})
