import { createFormTab } from '../form-tab'

test('createFormTab is controlled through setActiveKey', () => {
  const tab = createFormTab('one')
  expect(tab.activeKey).toBe('one')
  tab.setActiveKey('two')
  expect(tab.activeKey).toBe('two')
})
