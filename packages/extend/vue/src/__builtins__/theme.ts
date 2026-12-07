import { computed } from 'vue'
import { theme } from '@w-sue/design-web-vue'
import { schemaThemeVariables } from './theme-variables'

export const useSchemaTheme = () => {
  const { token } = theme.useToken()
  return computed(() => schemaThemeVariables(token.value))
}
