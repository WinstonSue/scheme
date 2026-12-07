import { transformToSchema } from '../'

test('transformToSchema keeps sibling fields', () => {
  const tree = {
    id: 'root',
    componentName: 'Form',
    props: { labelCol: 6 },
    children: [
      {
        id: 'a',
        componentName: 'Field',
        props: { name: 'a', type: 'string' },
        children: [],
      },
      {
        id: 'b',
        componentName: 'Field',
        props: { name: 'b', type: 'string' },
        children: [],
      },
    ],
  }
  const result = transformToSchema(tree as any)
  expect(Object.keys(result.schema.properties || {})).toEqual(['a', 'b'])
  expect(result.form).toEqual({ labelCol: 6 })
})
