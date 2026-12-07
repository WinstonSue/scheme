export * from '@w-sue/schema-core-engine'
export * from '@w-sue/schema-core-schema'
export * from '@w-sue/schema-core-reactive'
export * from '@w-sue/schema-core-validator'
export * from '@w-sue/schema-core-shared'
export * from '@w-sue/schema-core-path'

// 兼容：core-engine 内部有同名导出（如 FormPathPattern），这里以 shared/path 为准再显式覆盖一次
export { FormPath } from '@w-sue/schema-core-shared'
export type { FormPathPattern } from '@w-sue/schema-core-shared'

