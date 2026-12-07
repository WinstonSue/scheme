window.addEventListener(
  'message',
  (event) => {
    const { source, ...payload } = event.data
    if (source === '@w-sue/schema-devtools-inject-script') {
      chrome.runtime.sendMessage({
        source,
        ...payload,
      })
    }
  },
  false
)
