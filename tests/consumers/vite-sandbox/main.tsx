import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createDesigner } from '@designable/core'
import { Designer, Workspace } from '@designable/react'
import { Sandbox } from '@designable/react-sandbox'
import { ConfigProvider } from '@w-sue/design-web-react'
import '@w-sue/design-spec/reset.css'

function App() {
  const engine = useMemo(
    () => createDesigner({ rootComponentName: 'Form' }),
    []
  )
  const [appearance, setAppearance] = useState<'light' | 'dark'>('light')
  const [brand, setBrand] = useState('#1677ff')
  const [variables, setVariables] = useState(true)
  return (
    <ConfigProvider theme={{ token: { colorPrimary: brand } }}>
      <button
        onClick={() => {
          setAppearance(appearance === 'light' ? 'dark' : 'light')
          setBrand('#d4380d')
        }}
      >
        Toggle theme
      </button>
      <button onClick={() => setVariables(false)}>Clear variables</button>
      <Designer
        engine={engine}
        theme={appearance}
        position="relative"
        variables={variables ? { 'dn-custom': appearance } : {}}
      >
        <Workspace id="sandbox-consumer">
          <Sandbox
            jsAssets={[`${location.origin}/assets/sandbox.js`]}
            jsAssetType="module"
          />
        </Workspace>
      </Designer>
    </ConfigProvider>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
