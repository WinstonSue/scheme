import React from 'react'
import { render } from '@testing-library/react'
import { Layout } from '../containers/Layout'

test('designer theme and explicit variables update without remounting, including removed overrides', () => {
  const { container, rerender } = render(
    <Layout
      theme="light"
      variables={{ 'dn-brand-color': '#d4380d', 'dn-custom': 'initial' }}
    >
      <div>Editor</div>
    </Layout>
  )
  const root = container.querySelector<HTMLElement>('.dn-app')!
  expect(root.dataset.theme).toBe('light')
  expect(root.style.getPropertyValue('--dn-brand-color')).toBe('#d4380d')
  expect(root.style.getPropertyValue('--dn-height-sm')).toBe('28px')
  rerender(
    <Layout theme="dark" variables={{ 'dn-brand-color': '#722ed1' }}>
      <div>Editor</div>
    </Layout>
  )
  expect(container.querySelector('.dn-app')).toBe(root)
  expect(root.dataset.theme).toBe('dark')
  expect(root.style.getPropertyValue('--dn-brand-color')).toBe('#722ed1')
  expect(root.style.getPropertyValue('--dn-component-background')).toBe(
    '#181818'
  )
  expect(root.style.getPropertyValue('--dn-custom')).toBe('')
})
