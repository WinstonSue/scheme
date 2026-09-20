import * as Types from './types'
import * as Models from './models'

declare global {
  namespace Sue.Schema.Core {
    export { Types, Models }
  }
}
