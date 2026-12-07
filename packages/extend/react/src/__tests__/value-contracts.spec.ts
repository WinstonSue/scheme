import { serializeColor, optionLabel, maskOTP, displayValue } from '../__builtins__/value'
import { serializeColor as vueSerializeColor } from '../../../vue/src/__builtins__/value'

describe.each([['React', serializeColor], ['Vue', vueSerializeColor]])('%s color persistence', (_framework, serialize) => {
  it('stores color primitives and gradient stops without leaking library instances', () => {
    const solid = { toCssString: () => 'rgb(22, 119, 255)' }
    expect(serialize(solid)).toBe('rgb(22, 119, 255)')
    const gradient = { isGradient: () => true, getColors: () => [
      { color: solid, percent: 0 }, { color: '#52c41a', percent: 100 },
    ] }
    const value = serialize(gradient)
    expect(JSON.parse(JSON.stringify(value))).toEqual([
      { color: 'rgb(22, 119, 255)', percent: 0 }, { color: '#52c41a', percent: 100 },
    ])
    expect(serialize({ cleared: true, isGradient: () => true })).toBe('')
  })
})
it('readPretty retains falsey labels and values, primitive options, ranges and OTP masking', () => {
  expect(optionLabel(0, [{ label: '', value: 0 }])).toBe('')
  expect(optionLabel('b', ['a', 'b'])).toBe('b')
  expect(optionLabel('missing', [{ label: 'A', value: 'a' }])).toBe('missing')
  expect(displayValue([0, 10])).toBe('0 ~ 10')
  expect(maskOTP('1234', true)).toBe('••••')
  expect(maskOTP('1234', '*')).toBe('****')
  expect(maskOTP('1234', false)).toBe('1234')
})
