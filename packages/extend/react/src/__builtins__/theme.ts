import { theme } from '@w-sue/design-web-react'
import { schemaThemeVariables } from './theme-variables'

export const useSchemaTheme = () => schemaThemeVariables(theme.useToken().token)
