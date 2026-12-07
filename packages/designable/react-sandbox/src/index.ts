import { ConfigProvider, theme as sueTheme } from '@w-sue/design-web-react'
import React, { useRef, useEffect } from 'react'
import { isFn, globalThisPolyfill } from '@designable/shared'
import {
  useDesigner,
  useWorkspace,
  useLayout,
  usePrefix,
} from '@designable/react'
import { createRoot, Root } from 'react-dom/client'

export interface ISandboxProps {
  style?: React.CSSProperties
  cssAssets?: string[]
  jsAssets?: string[]
  /**
   * 默认保持向后兼容使用经典脚本。
   * 当使用 Vite 等输出 ESM 的构建产物时，建议设置为 'module'。
   */
  jsAssetType?: 'text/javascript' | 'module'
  scope?: any
}

export const useSandbox = (props: React.PropsWithChildren<ISandboxProps>) => {
  const ref = useRef<HTMLIFrameElement | undefined>(undefined)
  const appCls = usePrefix('app')
  const designer = useDesigner()
  const workspace = useWorkspace()
  const layout = useLayout()
  const { token } = sueTheme.useToken()
  const cssAssets = props.cssAssets || []
  const jsAssets = props.jsAssets || []
  const cssAssetKey = JSON.stringify(cssAssets)
  const jsAssetKey = JSON.stringify(jsAssets)
  const copiedVariables = useRef<string[]>([])
  const jsAssetType = props.jsAssetType || 'text/javascript'
  const getCSSVar = (name: string) => {
    const host = ref.current?.closest(`.${appCls}`)
    return host ? getComputedStyle(host).getPropertyValue(name) : ''
  }
  const syncFrame = () => {
    const frameWindow = ref.current?.contentWindow
    const body = ref.current?.contentDocument?.body
    if (!frameWindow || !body) return
    frameWindow['__DESIGNABLE_SANDBOX_SCOPE__'] = props.scope
    frameWindow['__DESIGNABLE_LAYOUT__'] = layout
    frameWindow['__DESIGNABLE_THEME__'] = token
    body.dataset.theme = layout.theme === 'dark' ? 'dark' : 'light'
    body.style.setProperty(
      'background-color',
      getCSSVar('--dn-component-background') || token.colorBgContainer,
      'important'
    )
    const host = ref.current.closest(`.${appCls}`)
    if (host) {
      copiedVariables.current.forEach((name) => body.style.removeProperty(name))
      const style = getComputedStyle(host)
      copiedVariables.current = Array.from(style).filter((name) =>
        name.startsWith('--')
      )
      copiedVariables.current.forEach((name) =>
        body.style.setProperty(name, style.getPropertyValue(name))
      )
    }
  }
  useEffect(() => {
    if (ref.current && workspace) {
      const frameWindow = ref.current.contentWindow
      const previousRoot: Root | undefined =
        frameWindow['__DESIGNABLE_SANDBOX_REACT_ROOT__']
      previousRoot?.unmount()
      delete frameWindow['__DESIGNABLE_SANDBOX_REACT_ROOT__']
      delete frameWindow['__DESIGNABLE_SANDBOX_RENDER__']
      const styles = cssAssets
        ?.map?.((css) => {
          return `<link media="all" rel="stylesheet" href="${css}" />`
        })
        .join('\n')
      const scripts = jsAssets
        ?.map?.((js) => {
          return `<script src="${js}" type="${jsAssetType}" ></script>`
        })
        .join('\n')
      ref.current.contentWindow['__DESIGNABLE_SANDBOX_SCOPE__'] = props.scope
      ref.current.contentWindow['__DESIGNABLE_LAYOUT__'] = layout
      ref.current.contentWindow['__DESIGNABLE_THEME__'] = token
      ref.current.contentWindow['__DESIGNABLE_ENGINE__'] = designer
      ref.current.contentWindow['__DESIGNABLE_WORKSPACE__'] = workspace
      ref.current.contentWindow['Schema'] = globalThisPolyfill['Schema']
      ref.current.contentWindow['Designable'] = globalThisPolyfill['Designable']
      ref.current.contentDocument.open()
      ref.current.contentDocument.write(`
      <!DOCTYPE html>
        <head>
          ${styles}
        </head>
        <style>
          html{
            overflow: overlay;
          }
          ::-webkit-scrollbar {
            width: 5px;
            height: 5px;
          }
          ::-webkit-scrollbar-thumb {
            background-color:var(--dn-scrollbar-color, ${getCSSVar('--dn-scrollbar-color')});
            border-radius: 0;
            transition: all .25s ease-in-out;
          }
          ::-webkit-scrollbar-thumb:hover {
            background-color: var(--dn-scrollbar-hover-color, ${getCSSVar('--dn-scrollbar-hover-color')});
          }
          body{
            margin:0;
            padding:0;
            overflow-anchor: none;
            user-select:none;
            background-color:${token.colorBgContainer} !important;
          }
          html{
            overflow-anchor: none;
          }
          .inherit-cusor * {
            cursor: inherit !important;
          }
        </style>
        <body data-theme="${layout.theme === 'dark' ? 'dark' : 'light'}">
          <div id="__SANDBOX_ROOT__"></div>
          ${scripts}
        </body>
      </html>
      `)
      ref.current.contentDocument.close()
      syncFrame()
    }
  }, [workspace, jsAssetType, cssAssetKey, jsAssetKey, designer])
  useEffect(() => {
    syncFrame()
    ref.current?.contentWindow?.['__DESIGNABLE_SANDBOX_RENDER__']?.()
  }, [layout, token, props.scope])
  return ref
}

if (globalThisPolyfill.frameElement) {
  //解决iframe内嵌如果iframe被移除，内部React无法回收内存的问题
  globalThisPolyfill.addEventListener('unload', () => {
    const anyWin = globalThisPolyfill as any
    const root: Root | undefined = anyWin.__DESIGNABLE_SANDBOX_REACT_ROOT__
    if (root) root.unmount()
  })
}

export const useSandboxScope = () => {
  return globalThisPolyfill['__DESIGNABLE_SANDBOX_SCOPE__']
}

export const renderSandboxContent = (
  render: (scope?: any) => React.ReactElement
) => {
  if (isFn(render)) {
    const container = document.getElementById('__SANDBOX_ROOT__')
    if (!container) return
    const anyWin = globalThisPolyfill as any
    const root: Root =
      anyWin.__DESIGNABLE_SANDBOX_REACT_ROOT__ ||
      (anyWin.__DESIGNABLE_SANDBOX_REACT_ROOT__ = createRoot(container))
    const paint = () => {
      const tokens = anyWin.__DESIGNABLE_THEME__
      root.render(
        React.createElement(
          ConfigProvider,
          {
            theme: {
              token: tokens,
              // Tokens are already resolved by the parent provider. Applying
              // the dark algorithm again would shift the custom brand color.
              algorithm: () => tokens,
            },
          },
          render(useSandboxScope())
        )
      )
    }
    anyWin.__DESIGNABLE_SANDBOX_RENDER__ = paint
    paint()
  }
}

export const Sandbox: React.FC<ISandboxProps> = (props) => {
  const { cssAssets, jsAssets, jsAssetType, scope, style, ...iframeProps } =
    props
  return React.createElement('iframe', {
    ...iframeProps,
    ref: useSandbox(props),
    style: {
      height: '100%',
      width: '100%',
      border: 'none',
      display: 'block',
      ...style,
    },
  })
}
