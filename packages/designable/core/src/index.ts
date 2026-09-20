import * as Core from './exports'
export * from './exports'
import { globalThisPolyfill } from '@designable/shared'

if (globalThisPolyfill?.['Designable']?.['Core']) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      __esModule: true,
      ...globalThisPolyfill['Designable']['Core'],
    }
  }
} else {
  globalThisPolyfill['Designable'] = globalThisPolyfill['Designable'] || {}
  globalThisPolyfill['Designable'].Core = Core
}
