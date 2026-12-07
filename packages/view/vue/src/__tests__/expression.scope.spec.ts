import { render } from '@testing-library/vue'
import { createForm } from '@w-sue/schema-core'
import { defineComponent, h } from 'vue'
import { FormProvider, ExpressionScope, createSchemaField } from '..'

test('expression scope', async () => {
  const Container = defineComponent({
    setup(_props, { slots }) {
      return () =>
        h(ExpressionScope, { value: { $innerScope: 'inner scope value' } }, {
          default: () => slots.default?.() ?? [],
        })
    },
  })
  const Input = defineComponent({
    props: ['text'],
    setup(props) {
      return () =>
        h('div', { 'data-testid': 'test-input' }, String(props.text ?? ''))
    },
  })
  const SchemaField = createSchemaField({
    components: { Container, Input },
  })
  const form = createForm()
  const { getByTestId } = render(
    defineComponent({
      components: {
        FormProvider,
        ...SchemaField,
      },
      setup() {
        return { form }
      },
      template: `<FormProvider :form="form">
    <SchemaField :scope="{ $outerScope: 'outer scope value' }">
      <SchemaVoidField x-component="Container">
        <SchemaVoidField
          name="div"
          x-component="Input"
          :x-component-props="{ text: '{{$innerScope + $outerScope}}' }"
        />
      </SchemaVoidField>
    </SchemaField>
  </FormProvider>`,
    })
  )

  expect(getByTestId('test-input').textContent).toBe(
    'inner scope valueouter scope value'
  )
})
