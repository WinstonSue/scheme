import { defineComponent, h, nextTick } from 'vue'
import { render, fireEvent } from '@testing-library/vue'
import { mount } from '@vue/test-utils'
import { createForm } from '@w-sue/schema-core'
import {
  FormProvider,
  FormConsumer,
  Field,
  ObjectField,
  VoidField,
} from '../components'
import { useParentForm, useField } from '../hooks'

const base = {
  FormProvider,
  FormConsumer,
  ObjectField,
  VoidField,
  Field,
}

const Input = defineComponent({
  props: ['value'],
  setup(props, { attrs }) {
    const fieldRef = useField()
    return () => {
      const field = fieldRef.value
      const a = attrs as Record<string, unknown>
      return h('input', {
        class: 'test-input',
        ...a,
        value: props.value,
        'data-testid': field.path.toString(),
        onInput: (e: Event) => {
          const el = e.target as HTMLInputElement
          ;(a.onChange as ((v: unknown) => void) | undefined)?.(el.value)
        },
      })
    }
  },
})

test('render form', () => {
  const form = createForm()
  render(
    defineComponent({
      components: base,
      setup() {
        return { form }
      },
      template: `<FormProvider :form="form">
      <FormConsumer>
        <template #default="{ form }">
          {{ form.mounted }}
        </template>
      </FormConsumer>
      <FormConsumer />
    </FormProvider>`,
    })
  )

  expect(form.mounted).toBeTruthy()
})

const DisplayParentForm = defineComponent({
  setup() {
    const form = useParentForm()

    return () => h('div', form.value.displayName)
  },
})

test('useParentForm', () => {
  const { queryByTestId } = render(
    defineComponent({
      components: {
        ...base,
        DisplayParentForm,
      },
      setup() {
        const form = createForm()
        return { form }
      },
      template: `<FormProvider :form="form">
    <ObjectField name="aa">
      <Field name="bb">
        <DisplayParentForm data-testid="111" />
      </Field>
    </ObjectField>
    <VoidField name="cc">
      <Field name="dd">
        <DisplayParentForm data-testid="222" />
      </Field>
    </VoidField>
    <DisplayParentForm data-testid="333" />
  </FormProvider>`,
    })
  )
  expect(queryByTestId('111')!.textContent).toBe('ObjectField')
  expect(queryByTestId('222')!.textContent).toBe('Form')
  expect(queryByTestId('333')!.textContent).toBe('Form')
})

test('useInjectionCleaner', async () => {
  const form = createForm()

  const { getByTestId } = render(
    defineComponent({
      components: {
        ...base,
        Input,
      },
      name: 'TestComponent',
      setup() {
        return {
          form,
          Input,
        }
      },
      template: `<FormProvider :form="form">
      <Field name="parent">
        <FormProvider :form="form">
          <Field name="inner" :component="[Input]" />
        </FormProvider>
        <Field name="outer" :component="[Input]" />
      </Field>
    </FormProvider>`,
    })
  )
  expect(form.mounted).toBeTruthy()
  expect(form.query('inner').take().mounted).toBeTruthy()
  expect(form.query('parent.outer').take().mounted).toBeTruthy()
  await fireEvent.update(getByTestId('parent.outer'), '123')
  expect(form.getValuesIn('parent.outer')).toBe('123')
  await fireEvent.update(getByTestId('inner'), '123')
  expect(form.getValuesIn('inner')).toBe('123')
})

test('FormConsumer', async () => {
  const form = createForm({
    values: {
      a: 'abc',
    },
  })
  const ConsumerHost = defineComponent({
    components: {
      ...base,
      Input,
    },
    setup() {
      return { form, Input }
    },
    template: `<FormProvider :form="form">
      <Field name="a" :component="[Input]" />
      <FormConsumer ref="consumerRef">
        <template #default="{ form }">
          <div class="consumer">{{JSON.stringify(form.values)}}</div>
        </template>
      </FormConsumer>
    </FormProvider>`,
  })
  const wrapper = mount(ConsumerHost)
  expect(form.getValuesIn('a')).toBe('abc')
  expect(wrapper.find('.consumer').text()).toBe('{"a":"abc"}')
  form.setDisplay('none')
  expect(form.getValuesIn('a')).toBeUndefined()
  const consumer = wrapper.findComponent(FormConsumer)
  await consumer.vm.$forceUpdate()
  await nextTick()
  expect(wrapper.find('.consumer').text()).toBe('{}')
})
