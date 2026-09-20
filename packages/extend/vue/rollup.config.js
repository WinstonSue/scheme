import baseConfig, {
  removeImportStyleFromInputFilePlugin,
} from '../../../scripts/rollup.base.js'

export default baseConfig(
  'schema.vue.adapter',
  'Sue.Schema.VueAdapter',
  removeImportStyleFromInputFilePlugin()
)
