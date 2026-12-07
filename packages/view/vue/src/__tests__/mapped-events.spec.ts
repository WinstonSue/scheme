import { defineComponent, h } from 'vue'
import { render, fireEvent, waitFor } from '@testing-library/vue'
import { createForm } from '@w-sue/schema-core'
import { connect, mapProps, FormProvider, Field } from '../'

test('mapped events and readonly state are not overwritten by Vue attribute fallthrough', async () => {
  const onChange = jest.fn()
  const form = createForm({ values: { selected: 'initial' } })
  const Native = defineComponent({
    props: ['value', 'disabled'],
    emits: ['change'],
    setup(props, { emit }) {
      return () =>
        h(
          'button',
          {
            'data-testid': 'mapped-control',
            disabled: props.disabled,
            onClick: () => emit('change', { value: 'stored' }),
          },
          String(props.value)
        )
    },
  })
  const Mapped = connect(
    Native,
    mapProps((props: any) => {
      const change = props.onChange
      return {
        ...props,
        disabled: props.disabled || props.readOnly,
        onChange: (info: { value: string }) => change?.(info.value),
      }
    })
  )
  const { getByTestId } = render(
    defineComponent({
      setup: () => () =>
        h(FormProvider, { form }, () =>
          h(Field, {
            name: 'selected',
            component: [Mapped, { disabled: false, onChange }],
          })
        ),
    })
  )
  await fireEvent.click(getByTestId('mapped-control'))
  expect(form.values.selected).toBe('stored')
  expect(onChange).toHaveBeenCalledTimes(1)
  expect(onChange).toHaveBeenCalledWith('stored')
  form.setPattern('readOnly')
  await waitFor(() =>
    expect(getByTestId('mapped-control').hasAttribute('disabled')).toBe(true)
  )
})
