import DefaultTheme from 'vitepress/theme'
import HomeView from './HomeView.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeView', HomeView)
  }
}
