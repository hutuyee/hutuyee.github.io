import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ShitForgeEditor from './components/ShitForgeEditor.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ShitForgeEditor', ShitForgeEditor)
  },
} satisfies Theme
