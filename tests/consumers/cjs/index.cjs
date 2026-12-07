const { createForm } = require('@w-sue/schema-core')

const form = createForm({ values: { title: 'cjs' } })
if (form.values.title !== 'cjs') {
  throw new Error('CJS createForm fixture failed')
}

console.log('cjs consumer ok')
