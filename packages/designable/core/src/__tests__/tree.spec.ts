import { TreeNode } from '../models/TreeNode'

describe('TreeNode', () => {
  test('creates a tree and appends children', () => {
    const root = new TreeNode({ componentName: 'Form', props: { labelCol: 6 } })
    expect(root.componentName).toBe('Form')
    expect(root.isRoot).toBe(true)

    const field = new TreeNode({
      componentName: 'Field',
      props: { name: 'title', type: 'string' },
    })
    root.append(field)

    expect(root.children).toHaveLength(1)
    expect(root.children[0].componentName).toBe('Field')
    expect(root.children[0].parent).toBe(root)
    expect(root.children[0].props.name).toBe('title')
  })

  test('clones a subtree without sharing identity', () => {
    const root = new TreeNode({
      componentName: 'Form',
      children: [
        { componentName: 'Field', props: { name: 'a' } },
        { componentName: 'Field', props: { name: 'b' } },
      ],
    })
    const cloned = root.clone()
    expect(cloned).not.toBe(root)
    expect(cloned.children.map((child) => child.props.name)).toEqual(['a', 'b'])
    expect(cloned.children[0]).not.toBe(root.children[0])
  })
})
