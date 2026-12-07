import { defineSettings, settingsToSchema } from '../index'
describe('settings definitions', () => {
  it('preserves values when a field is conditionally hidden', () => {
    const definition = defineSettings<{ width: number; enabled: boolean }>({
      fields: [
        { key: 'width', editor: 'number', visible: (values) => values.enabled },
        { key: 'enabled', editor: 'checkbox' },
      ],
    })
    const values = { width: 240, enabled: false }
    expect(
      settingsToSchema(definition, values, undefined).properties?.width[
        'x-display'
      ]
    ).toBe('hidden')
    expect(values.width).toBe(240)
  })
  it('rejects duplicate bindings', () => {
    expect(() =>
      defineSettings<{ width: number }>({
        fields: [
          { key: 'width', editor: 'number' },
          { key: 'width', editor: 'number' },
        ],
      })
    ).toThrow('Duplicate')
  })
})
