import {
  defineComponent,
  h,
  ref,
  nextTick,
  type FunctionalComponent,
} from 'vue'
import { render, fireEvent, waitFor } from '@testing-library/vue'
import {
  createForm,
  Field as FieldType,
  isField,
  isVoidField,
  onFieldChange,
} from '@w-sue/schema-core'
import { useField, useFormEffects, connect, mapProps, mapReadPretty } from '../'
import {
  FormProvider,
  ArrayField,
  ObjectField,
  VoidField,
  Field,
} from '../components'
import ReactiveField from '../components/ReactiveField'
import { withDomAliases } from './domAliases'

const coreFieldUi = {
  FormProvider,
  ArrayField,
  ObjectField,
  VoidField,
  Field,
  ReactiveField,
}

const Decorator = defineComponent({
  props: ['label'],
  setup(props, { attrs, slots }) {
    return () => h('div', attrs, [props.label, slots.default?.()])
  },
})

const Input = defineComponent({
  props: ['value'],
  setup(props, { attrs }) {
    const fieldRef = useField()
    return () => {
      const field = fieldRef.value
      const onChange = attrs.onChange as ((v: unknown) => void) | undefined
      const cls = attrs.class
      return h('input', {
        class: ['test-input', cls].flat().filter(Boolean),
        style: attrs.style as Record<string, string> | undefined,
        type: 'text',
        value: props.value ?? '',
        'data-testid': field.address.toString(),
        onInput: (e: Event) => {
          onChange?.((e.target as HTMLInputElement).value)
        },
      })
    }
  },
})

const Normal: FunctionalComponent = () => h('div')

test('render field', async () => {
  const form = createForm()
  const onChange = jest.fn()
  const atChange = jest.fn()
  const atBlur = jest.fn()
  const atFocus = jest.fn()

  const { getByTestId, queryByTestId, queryByText } = render(
    defineComponent({
      name: 'TestComponent',
      components: withDomAliases({
        ...coreFieldUi,
        Decorator,
        Input,
        Normal,
      }),
      data() {
        return {
          form,
          Normal,
          Input,
          Decorator,
          onChange,
          atChange,
          atFocus,
          atBlur,
        }
      },
      template: `<FormProvider :form="form">
      <Field
        name="aa"
        :decorator="[Decorator, {label: 'aa-decorator'}]"
        :component="[Input, { onChange }]"
      />
      <ArrayField name="bb" :decorator="[Decorator]">
        <div data-testid="bb-children"></div>
      </ArrayField>
      <ObjectField name="cc" :decorator="[Decorator]">
        <Field name="mm" :decorator="[Decorator]" :component="[Input]" />
        <ObjectField name="pp" :decorator="[Decorator]" />
        <ArrayField name="tt" :decorator="[Decorator]" />
        <VoidField name="ww" />
      </ObjectField>
      <VoidField name="dd" :decorator="[Decorator]">
        <div data-testid="dd-children">
          <Field name="oo" :decorator="[Decorator]" :component="[Input]" />
        </div>
      </VoidField>
      <VoidField name="xx" :decorator="[Decorator]" :component="[Normal]" />
      <Field
        name="ee"
        :visible="false"
        :decorator="[Decorator]"
        :component="[Input]"
      />
      <Field name="ff" :decorator="[]" :component="[]" />
      <Field name="gg" :decorator="null" :component="null" />
      <Field name="hh" :decorator="[null]" :component="[null, null]" />
      <Field
        name="kk"
        :decorator="[Decorator]"
        :component="[Input, { onChange: null }]"
      />
      <Field
        name="ll"
        :decorator="[Decorator]"
        :component="[Input, { '@change': atChange, '@focus': atFocus, '@blur': atBlur }]"
      />
      <Field
        name="mm"
        :decorator="[Decorator]"
      ><div data-testid="mm-children"></div></Field>
    </FormProvider>`,
    })
  )
  expect(form.mounted).toBeTruthy()
  expect(form.query('aa').take().mounted).toBeTruthy()
  expect(form.query('bb').take().mounted).toBeTruthy()
  expect(form.query('cc').take().mounted).toBeTruthy()
  expect(form.query('dd').take().mounted).toBeTruthy()
  await fireEvent.update(getByTestId('aa'), '123')
  await fireEvent.update(getByTestId('kk'), '123')
  await fireEvent.focus(getByTestId('ll'))
  await fireEvent.blur(getByTestId('ll'))
  await fireEvent.update(getByTestId('ll'), '123')
  expect(onChange).toBeCalledTimes(1)
  expect(atChange).toBeCalledTimes(1)
  expect(atFocus).toBeCalledTimes(1)
  expect(atBlur).toBeCalledTimes(1)
  expect(getByTestId('bb-children')).not.toBeUndefined()
  expect(getByTestId('dd-children')).not.toBeUndefined()
  expect(queryByTestId('ee')).toBeNull()
  expect(form.query('aa').get('value')).toEqual('123')
  expect(form.query('kk').get('value')).toEqual('123')
  expect(getByTestId('mm-children')).not.toBeUndefined()
  expect(queryByText('aa-decorator')).not.toBeNull()
})

const InputWithSlot = defineComponent({
  props: ['value'],
  setup(props, { attrs, slots }) {
    const fieldRef = useField()
    return () => {
      const field = fieldRef.value
      const onChange = attrs.onChange as ((v: unknown) => void) | undefined
      return h('div', {}, [
        h('input', {
          class: 'test-input',
          type: 'text',
          value: props.value ?? '',
          'data-testid': field.address.toString(),
          onInput: (e: Event) => {
            onChange?.((e.target as HTMLInputElement).value)
          },
        }),
        slots.append?.({ path: field.address.toString() }),
      ])
    }
  },
})

test('render in nesting slots with (ObjectField/ArrayField) no decorator', async () => {
  const form = createForm()

  const { getByTestId } = render(
    defineComponent({
      name: 'TestComponent',
      components: withDomAliases({
        ...coreFieldUi,
        Normal,
        InputWithSlot,
        Decorator,
      }),
      setup() {
        return {
          form,
          Normal,
          InputWithSlot,
          Decorator,
        }
      },
      template: `<FormProvider :form="form">
      <ObjectField name="cc" :component="['div']">
        <Field name="mm" :decorator="[Decorator]" :component="[InputWithSlot]">
          <template #append="{ path }">
            <span :data-testid="'slot-prop-' +path"></span>
          </template>
        </Field>
      </ObjectField>
      <VoidField name="dd" :component="['div']">
        <Field name="oo" :decorator="[Decorator]" :component="[InputWithSlot]" />
      </VoidField>
      
    </FormProvider>`,
    })
  )

  expect(getByTestId('dd.oo')).not.toBeUndefined()
  expect(getByTestId('cc.mm')).not.toBeUndefined()
  expect(getByTestId('slot-prop-cc.mm')).not.toBeUndefined()
})

test('render field with html attrs', async () => {
  const form = createForm()

  const { getByTestId } = render(
    defineComponent({
      name: 'TestComponent',
      components: withDomAliases({
        ...coreFieldUi,
        Input,
        Decorator,
      }),
      setup() {
        return {
          form,
          Input,
          Decorator,
        }
      },
      template: `<FormProvider :form="form">
      <Field
        name="aa"
        :decorator="[Decorator, {
          'data-testid': 'decorator',
          class: {
            'test-class': true
          },
          style: {
            marginRight: '10px'
          }
        }]"
        :component="[Input, {
          class: {
            'test-class': true
          },
          style: {
            marginLeft: '10px'
          }
        }]"
      />
    </FormProvider>`,
    })
  )
  expect(form.mounted).toBeTruthy()
  expect(form.query('aa').take().mounted).toBeTruthy()
  expect(getByTestId('aa').className.indexOf('test-input') !== -1).toBeTruthy()
  expect(getByTestId('aa').className.indexOf('test-class') !== -1).toBeTruthy()
  expect(getByTestId('aa').style.marginLeft).toEqual('10px')
  expect(
    getByTestId('decorator').className.indexOf('test-class') !== -1
  ).toBeTruthy()
  expect(getByTestId('decorator').style.marginRight).toEqual('10px')
})

test('ReactiveField', () => {
  render(
    defineComponent({
      components: withDomAliases({ ReactiveField }),
      template: `<ReactiveField />`,
    })
  )
  render(
    defineComponent({
      components: withDomAliases({ ReactiveField }),
      template: `<ReactiveField>
      <div></div>
    </ReactiveField>`,
    })
  )
})

test('useAttch', async () => {
  const form1 = createForm()
  const MyComponent = defineComponent({
    components: withDomAliases({
      ...coreFieldUi,
      Decorator,
      Input,
    }),
    props: ['form', 'name1', 'name2', 'name3', 'name4'],
    template: `<FormProvider :form="form">
      <Field :name="name1" :decorator="[Decorator]" :component="[Input]" />
      <ArrayField :name="name2" :decorator="[Decorator]" :component="[Input]" />
      <ObjectField :name="name3" :decorator="[Decorator]" :component="[Input]" />
      <VoidField :name="name4" :decorator="[Decorator]" :component="[Input]" />
    </FormProvider>`,
  })
  const { rerender } = render(MyComponent, {
    props: {
      form: form1,
      name1: 'aa',
      name2: 'bb',
      name3: 'cc',
      name4: 'dd',
    },
  })
  expect(form1.mounted).toBeTruthy()
  expect(form1.query('aa').take().mounted).toBeTruthy()
  expect(form1.query('bb').take().mounted).toBeTruthy()
  expect(form1.query('cc').take().mounted).toBeTruthy()
  expect(form1.query('dd').take().mounted).toBeTruthy()
  await rerender({
    form: form1,
    name1: 'aaa',
    name2: 'bbb',
    name3: 'ccc',
    name4: 'ddd',
  })
  await nextTick()
  expect(form1.query('aa').take().mounted).toBeFalsy()
  expect(form1.query('bb').take().mounted).toBeFalsy()
  expect(form1.query('cc').take().mounted).toBeFalsy()
  expect(form1.query('dd').take().mounted).toBeFalsy()
  expect(form1.query('aaa').take().mounted).toBeTruthy()
  expect(form1.query('bbb').take().mounted).toBeTruthy()
  expect(form1.query('ccc').take().mounted).toBeTruthy()
  expect(form1.query('ddd').take().mounted).toBeTruthy()
  const form2 = createForm()
  await rerender({
    form: form2,
    name1: 'aaa',
    name2: 'bbb',
    name3: 'ccc',
    name4: 'ddd',
  })
  await nextTick()
  expect(form1.unmounted).toBeTruthy()
  expect(form2.mounted).toBeTruthy()
})

test('useFormEffects', async () => {
  const form = createForm()
  const CustomField = defineComponent({
    props: ['value'],
    setup(props) {
      const fieldRef = useField<FieldType>()
      useFormEffects(() => {
        onFieldChange('aa', ['value'], (target) => {
          if (isVoidField(target)) return
          fieldRef.value.setValue(target.value)
        })
      })
      return () => {
        return h('div', { 'data-testid': 'custom-value' }, String(props.value ?? ''))
      }
    },
  })
  const { queryByTestId } = render(
    defineComponent({
      components: withDomAliases({
        ...coreFieldUi,
        Decorator,
        Input,
        CustomField,
      }),
      setup() {
        return { form, Decorator, Input, CustomField }
      },
      template: `<FormProvider :form="form">
      <Field name="aa" :decorator="[Decorator]" :component="[Input]" />
      <Field name="bb" :component="[CustomField]" />
    </FormProvider>`,
    })
  )
  expect(queryByTestId('custom-value')!.textContent).toEqual('')
  form.query('aa').take((aa) => {
    if (isField(aa)) {
      const value = '123' as any
      aa.setValue(value)
    }
  })
  await waitFor(() => {
    expect(queryByTestId('custom-value')!.textContent).toEqual('123')
  })
})

test('useFormEffects: should be reregister when formRef change', async () => {
  const CustomField = defineComponent({
    setup() {
      const reactiveText = ref()
      useFormEffects(() => {
        onFieldChange('aa', ['value'], (target) => {
          if (isVoidField(target)) return
          reactiveText.value = target.value
        })
      })
      return () =>
        h('div', { 'data-testid': 'custom-value' }, String(reactiveText.value ?? ''))
    },
  })

  const { queryByTestId } = render(
    defineComponent({
      components: withDomAliases({
        ...coreFieldUi,
        Input,
        Decorator,
        CustomField,
      }),
      setup() {
        const formRef = ref(createForm())
        return {
          formRef,
          Input,
          CustomField,
          changeForm() {
            formRef.value = createForm()
            formRef.value.setValues({ aa: 'text' })
          },
        }
      },
      template: `<FormProvider :form="formRef">
      <Field name="aa" :decorator="[Decorator]" :component="[Input]" />
      <VoidField name="bb" :component="[CustomField]" />
      <button data-testid="btn" @click="changeForm">Change</button>
    </FormProvider>`,
    })
  )

  expect(queryByTestId('custom-value')!.textContent).toEqual('')
  queryByTestId('btn')!.click()
  await waitFor(() => {
    expect(queryByTestId('custom-value')!.textContent).toEqual('text')
  })
})

const ReadPrettyDiv = defineComponent({
  setup() {
    return () => h('div', 'read pretty')
  },
})

test('connect', async () => {
  const CustomField = connect(
    defineComponent({
      props: ['list'],
      setup(props) {
        return () => h('div', String(props.list))
      },
    }),
    mapProps({ value: 'list', loading: true }, (props, field) => {
      return {
        ...props,
        mounted: field.mounted ? 1 : 2,
      }
    }),
    mapReadPretty(ReadPrettyDiv)
  )
  const BaseComponent = defineComponent({
    name: 'BaseComponent',
    props: ['value'],
    setup(props) {
      return () => h('div', String(props.value))
    },
  })
  const CustomField2 = connect(
    BaseComponent,
    mapProps({ value: true, loading: true }),
    mapReadPretty(ReadPrettyDiv)
  )

  const CustomField3 = connect(
    Input,
    mapProps(),
    mapReadPretty(ReadPrettyDiv)
  )

  const form = createForm()
  const { queryByText, getByTestId } = render(
    defineComponent({
      components: withDomAliases({
        ...coreFieldUi,
        Decorator,
        CustomField,
        CustomField2,
        CustomField3,
      }),
      setup() {
        return {
          form,
          Decorator,
          CustomField,
          CustomField2,
          CustomField3,
        }
      },
      template: `<FormProvider :form="form">
      <Field name="aa" :decorator="[Decorator]" :component="[CustomField]" />
      <Field name="bb" :decorator="[Decorator]" :component="[CustomField2]" />
      <Field name="cc" :decorator="[Decorator]" :component="[CustomField3]" />
    </FormProvider>`,
    })
  )
  form.query('aa').take((field) => {
    field.setState((state) => {
      state.value = '123'
    })
  })

  await waitFor(() => {
    expect(queryByText('123')).toBeTruthy()
  })

  await fireEvent.update(getByTestId('cc'), '123')
  expect(queryByText('123')).toBeTruthy()
  expect(form.query('cc').get('value')).toEqual('123')

  form.query('aa').take((field) => {
    if (!isField(field)) return
    field.readPretty = true
  })
  await waitFor(() => {
    expect(queryByText('123')).toBeNull()
    expect(queryByText('read pretty')).toBeTruthy()
  })
})
