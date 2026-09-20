import { createForm } from '../'
import { isReactive } from 'vue'

test('createForm returns an un reactive form instance.', () => {
  const form = createForm()
  expect(isReactive(form)).toBe(false)
})
