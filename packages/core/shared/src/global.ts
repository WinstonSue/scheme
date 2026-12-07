export const globalThisPolyfill: Window =
  typeof globalThis !== 'undefined'
    ? (globalThis as any)
    : typeof self !== 'undefined'
    ? self
    : typeof window !== 'undefined'
    ? window
    : (Function('return this')() as any)
