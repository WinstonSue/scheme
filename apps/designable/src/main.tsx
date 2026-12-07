import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Designer,
  IconWidget,
  Workbench,
  Workspace,
  ViewPanel,
  DesignerToolsWidget,
  ViewToolsWidget,
  OutlineTreeWidget,
  ResourceWidget,
  StudioPanel,
  CompositePanel,
  WorkspacePanel,
  ToolbarPanel,
  ViewportPanel,
  SettingsPanel,
  HistoryWidget,
} from '@designable/react'
import {
  SettingsForm,
  setNpmCDNRegistry,
} from '@designable/react-settings-form'
import { observer } from '@w-sue/schema-view-react'
import { createDesigner, GlobalRegistry } from '@designable/core'
import { Space, Button, Radio } from '@w-sue/design-web-react'
import '@w-sue/design-spec/reset.css'
import {
  designableComponents,
  registerDesignableSourceLocales,
  resourceInputSources,
  resourceLayoutSources,
  resourceArraySources,
  resourceDisplaySources,
} from './designableComponents'
import { Content } from './content'
import {
  MarkupSchemaWidget,
  PreviewWidget,
  SchemaEditorWidget,
} from './widgets'

setNpmCDNRegistry('//unpkg.com')
registerDesignableSourceLocales()
GlobalRegistry.registerDesignerBehaviors(designableComponents)

const Logo: React.FC = () => (
  <div style={{ display: 'flex', alignItems: 'center', fontSize: 14 }}>
    <IconWidget
      infer="Logo"
      style={{ margin: 10, height: 24, width: 'auto' }}
    />
  </div>
)

const Actions = observer(() => (
  <Space style={{ marginRight: 10 }}>
    <Radio.Group
      value={GlobalRegistry.getDesignerLanguage()}
      optionType="button"
      options={[
        { label: 'English', value: 'en-us' },
        { label: '简体中文', value: 'zh-cn' },
        { label: '한국어', value: 'ko-kr' },
      ]}
      onChange={(e) => {
        GlobalRegistry.setDesignerLanguage(e.target.value)
      }}
    />
    <Button>保存</Button>
    <Button type="primary">发布</Button>
  </Space>
))

const App = () => {
  const [appearance, setAppearance] = useState<'light' | 'dark'>('light')
  const engine = useMemo(
    () =>
      createDesigner({
        rootComponentName: 'Form',
      }),
    []
  )

  return (
    <Designer engine={engine} theme={appearance}>
      <Workbench>
        <StudioPanel
          logo={<Logo />}
          actions={
            <>
              <Button
                onClick={() =>
                  setAppearance(appearance === 'dark' ? 'light' : 'dark')
                }
              >
                切换明暗主题
              </Button>
              <Actions />
            </>
          }
        >
          <CompositePanel>
            <CompositePanel.Item title="panels.Component" icon="Component">
              <ResourceWidget
                title="sources.Inputs"
                sources={resourceInputSources}
              />
              <ResourceWidget
                title="sources.Layouts"
                sources={resourceLayoutSources}
              />
              <ResourceWidget
                title="sources.Arrays"
                sources={resourceArraySources}
              />
              <ResourceWidget
                title="sources.Displays"
                sources={resourceDisplaySources}
              />
            </CompositePanel.Item>
            <CompositePanel.Item title="panels.OutlinedTree" icon="Outline">
              <OutlineTreeWidget />
            </CompositePanel.Item>
            <CompositePanel.Item title="panels.History" icon="History">
              <HistoryWidget />
            </CompositePanel.Item>
          </CompositePanel>
          <Workspace id="form-1">
            <WorkspacePanel>
              <ToolbarPanel>
                <DesignerToolsWidget />
                <ViewToolsWidget
                  use={['DESIGNABLE', 'JSONTREE', 'MARKUP', 'PREVIEW']}
                />{' '}
              </ToolbarPanel>
              <ViewportPanel>
                <ViewPanel type="DESIGNABLE">{() => <Content />}</ViewPanel>
                <ViewPanel type="JSONTREE" scrollable={false}>
                  {(tree, onChange) => (
                    <SchemaEditorWidget tree={tree} onChange={onChange} />
                  )}
                </ViewPanel>
                <ViewPanel type="MARKUP" scrollable={false}>
                  {(tree) => <MarkupSchemaWidget tree={tree} />}
                </ViewPanel>
                <ViewPanel type="PREVIEW">
                  {(tree) => <PreviewWidget tree={tree} />}
                </ViewPanel>
              </ViewportPanel>
            </WorkspacePanel>
          </Workspace>
          <SettingsPanel title="panels.PropertySettings">
            <SettingsForm uploadAction="https://www.mocky.io/v2/5cc8019d300000980a055e76" />
          </SettingsPanel>
        </StudioPanel>
      </Workbench>
    </Designer>
  )
}

const container = document.getElementById('root')
if (container) {
  createRoot(container).render(<App />)
}
