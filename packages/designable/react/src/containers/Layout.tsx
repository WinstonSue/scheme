import React, { useContext } from 'react'
import { ConfigProvider, theme as sueTheme } from '@w-sue/design-web-react'
import { DesignerLayoutContext } from '../context'
import { IDesignerLayoutProps } from '../types'
import cls from 'classnames'

const ThemedLayout: React.FC<IDesignerLayoutProps> = (props) => {
  const { token } = sueTheme.useToken()
  const theme = props.theme ?? 'light'
  const prefixCls = props.prefixCls ?? 'dn-'
  const variables: React.CSSProperties & Record<string, string> = {
    '--dn-aux-cover-rect-dragging-color': token.colorText,
    '--dn-aux-cover-rect-dropping-color': token.colorText,
    '--dn-aux-dashed-box-color': token.colorPrimary,
    '--dn-aux-dashed-box-title-color': token.colorPrimary,
    '--dn-aux-free-selection-background-color': token.colorBgContainer,
    '--dn-aux-free-selection-border-color': token.colorBorderSecondary,
    '--dn-aux-insertion-color': token.colorPrimary,
    '--dn-aux-selection-box-border-color': token.colorPrimary,
    '--dn-aux-selection-box-color': token.colorWhite,
    '--dn-aux-selector-btn-active-bg-color': token.colorPrimaryBg,
    '--dn-aux-selector-btn-active-border-color': token.colorPrimary,
    '--dn-aux-selector-btn-active-color': token.colorPrimary,
    '--dn-aux-selector-btn-bg-color': token.colorBgContainer,
    '--dn-aux-selector-btn-border-color': token.colorBorderSecondary,
    '--dn-aux-selector-btn-color': token.colorText,
    '--dn-aux-selector-btn-hover-bg-color': token.colorFillSecondary,
    '--dn-aux-selector-btn-hover-border-color': token.colorPrimary,
    '--dn-aux-selector-btn-hover-color': token.colorPrimary,
    '--dn-brand-color': token.colorPrimary,
    '--dn-collapse-header-color': token.colorText,
    '--dn-composite-panel-highlight-bg-color': token.colorPrimaryBg,
    '--dn-composite-panel-tabs-bg-color': token.colorBgContainer,
    '--dn-composite-panel-tabs-color': token.colorText,
    '--dn-composite-panel-tabs-content-bg-color': token.colorBgContainer,
    '--dn-composite-panel-tabs-header-color': token.colorText,
    '--dn-composite-panel-tabs-hover-color': token.colorPrimary,
    '--dn-droppable-bg-color': token.colorBgContainer,
    '--dn-droppable-border-color': token.colorBorderSecondary,
    '--dn-droppable-color': token.colorPrimary,
    '--dn-empty-bg-color': token.colorBgContainer,
    '--dn-ghost-bg-color': token.colorBgContainer,
    '--dn-ghost-color': token.colorWhite,
    '--dn-main-panel-header-bg-color': token.colorBgContainer,
    '--dn-mobile-simulator-bg-color': token.colorBgLayout,
    '--dn-mobile-simulator-body-bg-color': token.colorBgContainer,
    '--dn-mobile-simulator-border-color': token.colorBorderSecondary,
    '--dn-outline-tree-bg-color': token.colorBgContainer,
    '--dn-outline-tree-color': token.colorText,
    '--dn-outline-tree-header-border-color': token.colorBorderSecondary,
    '--dn-outline-tree-insertion-bg-color': token.colorPrimary,
    '--dn-outline-tree-node-header-color': token.colorText,
    '--dn-outline-tree-node-hover-color': token.colorPrimary,
    '--dn-panel-active-bg-color': token.colorPrimaryBg,
    '--dn-panel-border-color': token.colorBorderSecondary,
    '--dn-pc-simulator-bg-color': token.colorBgLayout,
    '--dn-resize-handle-bg-color': token.colorBgContainer,
    '--dn-resize-handle-color': token.colorWhite,
    '--dn-resize-handle-hover-bg-color': token.colorFillSecondary,
    '--dn-resize-handle-hover-color': token.colorPrimary,
    '--dn-resource-content-bg-color': token.colorBgContainer,
    '--dn-resource-item-color': token.colorText,
    '--dn-resource-item-hover-color': token.colorPrimary,
    '--dn-responsive-simulator-bg-color': token.colorBgLayout,
    '--dn-scrollbar-color': token.colorTextQuaternary,
    '--dn-scrollbar-hover-color': token.colorTextTertiary,
    '--dn-toolbar-input-bg-color': token.colorBgContainer,
    '--dn-toolbar-input-border-color': token.colorBorderSecondary,
    '--dn-toolbar-input-color': token.colorText,
    '--dn-toolbar-input-handler-bg-color': token.colorBgContainer,
    '--dn-toolbar-input-hover-border-color': token.colorPrimary,
    '--dn-font-size-base': `${token.fontSize}px`,
    '--dn-font-size-sm': `${token.fontSizeSM}px`,
    '--dn-height-base': `${token.controlHeight}px`,
    '--dn-height-sm': `${token.controlHeightSM}px`,
    '--dn-height-lg': `${token.controlHeightLG}px`,
    '--dn-form-item-margin-bottom': `${token.marginLG}px`,
    '--dn-background-color-light': token.colorFillAlter,
    '--dn-heading-color': token.colorTextHeading,
    '--dn-text-color': token.colorText,
    '--dn-text-color-secondary': token.colorTextSecondary,
    '--dn-error-color': token.colorError,
    '--dn-warning-color': token.colorWarning,
    '--dn-success-color': token.colorSuccess,
    '--dn-primary-color': token.colorPrimary,
    '--dn-border-color-base': token.colorBorder,
    '--dn-border-color-split': token.colorBorderSecondary,
    '--dn-disabled-color': token.colorTextDisabled,
    '--dn-component-background': token.colorBgContainer,
    '--dn-border-radius-base': `${token.borderRadius}px`,
    '--dn-padding-xs': `${token.paddingXS}px`,
    '--dn-padding-sm': `${token.paddingSM}px`,
    '--dn-margin-xs': `${token.marginXS}px`,
    '--dn-white': token.colorWhite,
    '--dn-workspace-panel-bg-color': token.colorBgLayout,
  }
  Object.entries(props.variables ?? {}).forEach(([key, value]) => {
    variables[key.startsWith('--') ? key : `--${key}`] = value
  })
  return (
    <div
      data-theme={theme === 'dark' ? 'dark' : 'light'}
      className={cls(`${prefixCls}app`, `${prefixCls}${theme}`)}
      style={{
        color: token.colorText,
        background: token.colorBgLayout,
        fontFamily: token.fontFamily,
        ...variables,
      }}
    >
      <DesignerLayoutContext.Provider
        value={{ theme, prefixCls, position: props.position ?? 'fixed' }}
      >
        {props.children}
      </DesignerLayoutContext.Provider>
    </div>
  )
}

export const Layout: React.FC<IDesignerLayoutProps> = (props) => {
  const layout = useContext(DesignerLayoutContext)
  if (layout) return <>{props.children}</>
  return (
    <ConfigProvider
      theme={{
        algorithm:
          props.theme === 'dark'
            ? sueTheme.darkAlgorithm
            : sueTheme.defaultAlgorithm,
      }}
    >
      <ThemedLayout {...props} />
    </ConfigProvider>
  )
}
