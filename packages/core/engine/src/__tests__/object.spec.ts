import { createForm } from '../'
import { attach } from './shared'

test('create object field', () => {
  const form = attach(createForm())
  const object = attach(
    form.createObjectField({
      name: 'object',
    })
  )
  expect(object.value).toEqual({})
  expect(object.addProperty).toBeDefined()
  expect(object.removeProperty).toBeDefined()
  expect(object.existProperty).toBeDefined()
})

test('create object field methods', () => {
  const form = attach(createForm())
  const object = attach(
    form.createObjectField({
      name: 'object',
      value: {},
    })
  )
  expect(object.value).toEqual({})
  object.addProperty('aaa', 123)
  expect(object.value).toEqual({ aaa: 123 })
  object.removeProperty('aaa')
  expect(object.value).toEqual({})
  expect(object.existProperty('aaa')).toBeFalsy()
})

test('object field removeProperty ignores missing keys', () => {
  const form = attach(createForm())
  const object = attach(
    form.createObjectField({
      name: 'object',
      value: {},
    })
  )
  object.addProperty('keep', 1)
  object.removeProperty('missing')
  expect(object.value).toEqual({ keep: 1 })
})

test('object field cleans stale children after value mutation', () => {
  const form = attach(createForm())
  const object = attach(
    form.createObjectField({
      name: 'object',
      value: {},
    })
  )
  object.addProperty('keep', { title: 'keep' })
  object.addProperty('gone', { title: 'gone' })
  attach(
    form.createField({
      name: 'title',
      basePath: 'object.keep',
    })
  )
  attach(
    form.createField({
      name: 'title',
      basePath: 'object.gone',
    })
  )
  form.setValuesIn('object', { keep: { title: 'keep' } })
  expect(form.query('object.keep.title').take()).toBeDefined()
  expect(form.query('object.gone.title').take()).toBeUndefined()
})

test('setValidatorRule does not mutate shared validator objects', () => {
  const shared = { required: true, max: 3 }
  const form = attach(createForm())
  const fieldA = attach(
    form.createField({
      name: 'a',
      validator: shared,
    })
  )
  const fieldB = attach(
    form.createField({
      name: 'b',
      validator: shared,
    })
  )
  fieldA.setValidatorRule('max', 10)
  expect(shared.max).toEqual(3)
  expect((fieldB.validator as any).max ?? (fieldB.validator as any)[0]?.max).toEqual(
    3
  )
  expect((fieldA.validator as any)[0].max).toEqual(10)
})
