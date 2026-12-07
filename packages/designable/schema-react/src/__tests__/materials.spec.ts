import { TreeNode, GlobalRegistry } from '@designable/core'
import {
  transformToSchema,
  transformToTreeNode,
} from '@designable/schema-transformer'
import {
  AutoComplete,
  Mentions,
  Rate,
  Slider,
  Segmented,
  ColorPicker,
  Input,
  Field,
  Form,
} from '../components'

const materials = [
  AutoComplete,
  Mentions,
  Rate,
  Slider,
  Segmented,
  ColorPicker,
  Input,
]

test('new materials can be inserted, edited, exported and reloaded with the same values and component names', () => {
  GlobalRegistry.registerDesignerBehaviors([Field, Form, ...materials])
  const root = new TreeNode({ componentName: 'Form', props: { labelCol: 6 } })
  const resources = materials.flatMap((material) => material.Resource ?? [])
  resources.forEach((resource, index) => {
    const node = new TreeNode(resource.node.children[0].serialize())
    node.setProps({
      ...node.props,
      name: `field${index}`,
      title: `Edited ${index}`,
    })
    root.append(node)
  })
  const first = transformToSchema(root)
  const names = Object.values(first.schema.properties).map(
    (field: any) => field['x-component']
  )
  expect(names).toEqual(
    expect.arrayContaining([
      'AutoComplete',
      'Mentions',
      'Rate',
      'Slider',
      'Segmented',
      'ColorPicker',
      'Input.Search',
      'Input.OTP',
    ])
  )
  const restored = new TreeNode(
    transformToTreeNode(JSON.parse(JSON.stringify(first)))
  )
  const second = transformToSchema(restored)
  expect(second.form).toEqual(first.form)
  expect(second.schema.properties).toEqual(first.schema.properties)
  expect(
    restored.children.every((node) => node.props.title.startsWith('Edited '))
  ).toBe(true)
  const color = restored.children.find(
    (node) => node.props['x-component'] === 'ColorPicker'
  )
  expect(color.props.type).toBeUndefined()
})
