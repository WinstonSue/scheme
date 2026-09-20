declare let chrome: any

let created = false

const createPanel = () => {
  if (created) {
    return
  }

  chrome.devtools.inspectedWindow.eval(
    'window.__SUE_SCHEMA_DEV_TOOLS_HOOK__ && window.__SUE_SCHEMA_DEV_TOOLS_HOOK__.hasSchemaInstance',
    (hasSchema: boolean) => {
      if (!hasSchema) return
      created = true
      clearInterval(loadCheckInterval)
      chrome.devtools.panels.create(
        'Schema',
        'img/logo/scalable.png',
        './devpanel.html',
        function () {}
      )
    }
  )
}

const loadCheckInterval = setInterval(function () {
  createPanel()
}, 1000)

createPanel()
