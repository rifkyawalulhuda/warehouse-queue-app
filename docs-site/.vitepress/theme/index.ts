import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import DiagramFigure from './components/DiagramFigure.vue'
import ScreenshotSlot from './components/ScreenshotSlot.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DiagramFigure', DiagramFigure)
    app.component('ScreenshotSlot', ScreenshotSlot)
  },
} satisfies Theme
