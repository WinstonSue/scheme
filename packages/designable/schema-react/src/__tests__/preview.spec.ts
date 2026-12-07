import { Field } from '../components/Field'

test('Field preview registers designer behavior', () => {
  const behavior = Array.isArray(Field.Behavior)
    ? Field.Behavior[0]
    : Field.Behavior
  expect(behavior).toBeTruthy()
  expect(behavior.name).toBe('Field')
  expect(typeof behavior.selector).toBe('function')
})
