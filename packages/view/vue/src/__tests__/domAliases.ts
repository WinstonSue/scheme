import type { Component } from 'vue'

/**
 * 字符串模板经浏览器解析后标签会变成全小写（如 FormProvider → formprovider），
 * 需为每个组件额外注册小写别名才能解析。
 */
export function withDomAliases<T extends Record<string, Component | object>>(
  components: T
): T & Record<string, Component | object> {
  const out = { ...components } as Record<string, Component | object>
  for (const key of Object.keys(components)) {
    out[key.toLowerCase()] = components[key] as Component
  }
  return out as T & Record<string, Component | object>
}
