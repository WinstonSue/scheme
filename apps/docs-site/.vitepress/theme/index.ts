import DefaultTheme from 'vitepress/theme'
import './custom.css'
import HomeSections from './components/HomeSections.vue'
import CompareTable from './components/CompareTable.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeSections', HomeSections)
    app.component('CompareTable', CompareTable)
  },
}
