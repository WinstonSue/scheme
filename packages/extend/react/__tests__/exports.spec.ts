import * as Adapter from '../src'
import { FormStep } from '../src'
import { formatMomentValue, momentable } from '../src/__builtins__/moment'
import dayjs from 'dayjs'

const expected = [
  'ArrayBase',
  'ArrayTable',
  'ArrayTabs',
  'ArrayCards',
  'ArrayCollapse',
  'ArrayItems',
  'FormDialog',
  'FormDrawer',
  'Form',
  'FormItem',
  'FormLayout',
  'FormStep',
  'FormGrid',
  'FormTab',
  'FormCollapse',
  'FormButtonGroup',
  'Input',
  'Password',
  'Cascader',
  'Space',
  'PreviewText',
  'Radio',
  'Checkbox',
  'Select',
  'TreeSelect',
  'Transfer',
  'DatePicker',
  'TimePicker',
  'NumberPicker',
  'Switch',
  'Upload',
  'Submit',
  'Reset',
  'Editable',
  'SelectTable',
]

describe('React Sue adapter contracts', () => {
  test('public adapter exports stay stable', () => {
    expected.forEach((name) => {
      expect(Adapter[name]).toBeDefined()
    })
  })

  test('basic controls expose nested variants', () => {
    expect(Adapter.Input.TextArea).toBeDefined()
    expect(Adapter.DatePicker.RangePicker).toBeDefined()
    expect(Adapter.TimePicker.RangePicker).toBeDefined()
    expect(Adapter.PreviewText.Input).toBeDefined()
    expect(Adapter.PreviewText.DatePicker).toBeDefined()
    expect(Adapter.FormItem.BaseItem).toBeDefined()
    expect(Adapter.FormDialog.Footer).toBeDefined()
    expect(Adapter.FormDrawer.Footer).toBeDefined()
    expect(Adapter.FormDrawer.Extra).toBeDefined()
    expect(Adapter.ArrayBase.Item).toBeDefined()
  })

  test('FormStep keeps the state model without Sue Steps', () => {
    const step = FormStep.createFormStep(0)
    expect(step.current).toBe(0)
    expect(step.allowBack).toBe(false)
    expect(typeof step.next).toBe('function')
    expect(typeof step.back).toBe('function')
    expect(typeof step.submit).toBe('function')
    expect(FormStep.StepPane).toBeDefined()
  })

  test('date helpers keep schema string and range-array contracts', () => {
    expect(dayjs.isDayjs(momentable('2021-09-08'))).toBe(true)
    expect(formatMomentValue('2021-12-21 15:47:00', 'YYYY-MM-DD')).toBe(
      '2021-12-21'
    )
    expect(
      formatMomentValue(
        ['2021-12-21 15:47:00', '2021-12-29 15:47:00'],
        'YYYY-MM-DD'
      )
    ).toEqual(['2021-12-21', '2021-12-29'])
  })
})
