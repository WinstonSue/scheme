import baseConfig, {
  removeImportStyleFromInputFilePlugin,
} from '../../../scripts/rollup.base.js'

export default baseConfig(
  'schema.react.adapter',
  'Sue.Schema.ReactAdapter',
  removeImportStyleFromInputFilePlugin()
)
