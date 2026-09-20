<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

type Cell = string | { v: string; tip?: string }

function cellHtml(c: Cell): string {
  if (typeof c === 'string') return escapeHtml(c)
  if (!c.tip) return escapeHtml(c.v)
  return `<abbr title="${escapeAttr(c.tip)}">${escapeHtml(c.v)}</abbr>`
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeAttr(s: string) {
  return escapeHtml(s).replace(/"/g, '&quot;')
}

const { lang } = useData()

const cols = computed(() =>
  lang.value === 'zh-CN'
    ? [
        { key: 'feature', title: '能力' },
        { key: 'antd', title: 'Ant Design Form' },
        { key: 'fusion', title: 'Fusion Form' },
        { key: 'formik', title: 'Formik' },
        { key: 'finalForm', title: 'React Final Form' },
        { key: 'schemaForm', title: 'React Schema Form' },
        { key: 'hookForm', title: 'React Hook Form' },
        { key: 'schema1', title: 'Schema1.x' },
        { key: 'schema2', title: 'Schema2.x' },
      ]
    : [
        { key: 'feature', title: 'ability' },
        { key: 'antd', title: 'Ant Design Form' },
        { key: 'fusion', title: 'Fusion Form' },
        { key: 'formik', title: 'Formik' },
        { key: 'finalForm', title: 'React Final Form' },
        { key: 'schemaForm', title: 'React Schema Form' },
        { key: 'hookForm', title: 'React Hook Form' },
        { key: 'schema1', title: 'Schema1.x' },
        { key: 'schema2', title: 'Schema2.x' },
      ]
)

const rows = computed(() => {
  if (lang.value === 'zh-CN') {
    return [
      {
        feature: '自定义组件接入成本',
        antd: '4.x接入成本低',
        fusion: '高',
        formik: '低',
        finalForm: '低',
        schemaForm: { v: '高', tip: '因为耦合bootstrap' },
        hookForm: { v: '高', tip: '因为耦合React Ref' },
        schema1: '低',
        schema2: '低',
      },
      {
        feature: '性能',
        antd: { v: '4.x性能较好', tip: '只解决了值同步精确渲染' },
        fusion: '差',
        formik: '差',
        finalForm: { v: '较好', tip: '但只解决了值同步精确渲染' },
        schemaForm: '差',
        hookForm: { v: '好', tip: '但只解决了值同步精确渲染' },
        schema1: { v: '非常好', tip: '能解决联动过程中的精确渲染' },
        schema2: { v: '非常好', tip: '能解决联动过程中的精确渲染' },
      },
      {
        feature: '是否支持动态渲染',
        antd: '否',
        fusion: '否',
        formik: '否',
        finalForm: '否',
        schemaForm: '是',
        hookForm: '否',
        schema1: '是',
        schema2: '是',
      },
      {
        feature: '是否开箱即用',
        antd: '是',
        fusion: '是',
        formik: '否',
        finalForm: '否',
        schemaForm: '是',
        hookForm: '否',
        schema1: '是',
        schema2: '是',
      },
      {
        feature: '是否支持跨端',
        antd: '否',
        fusion: '否',
        formik: '否',
        finalForm: '否',
        schemaForm: '否',
        hookForm: '否',
        schema1: '是',
        schema2: '是',
      },
      {
        feature: '开发效率',
        antd: '一般',
        fusion: '一般',
        formik: '一般',
        finalForm: '一般',
        schemaForm: { v: '低', tip: '源码开发需要手工维护JSON' },
        hookForm: '一般',
        schema1: '高',
        schema2: '高',
      },
      {
        feature: '学习成本',
        antd: '低',
        fusion: '低',
        formik: '低',
        finalForm: '高',
        schemaForm: '高',
        hookForm: '低',
        schema1: '很高',
        schema2: { v: '高', tip: '概念大量减少' },
      },
      {
        feature: '视图代码可维护性',
        antd: { v: '低', tip: '大量条件表达式' },
        fusion: { v: '低', tip: '大量条件表达式' },
        formik: { v: '低', tip: '大量条件表达式' },
        finalForm: { v: '低', tip: '大量条件表达式' },
        schemaForm: '高',
        hookForm: { v: '低', tip: '大量条件表达式' },
        schema1: '高',
        schema2: '高',
      },
      {
        feature: '场景化封装能力',
        antd: '无',
        fusion: '无',
        formik: '无',
        finalForm: '无',
        schemaForm: '有',
        hookForm: '无',
        schema1: '有',
        schema2: '有',
      },
      {
        feature: '是否支持表单预览态',
        antd: '否',
        fusion: '是',
        formik: '否',
        finalForm: '否',
        schemaForm: '否',
        hookForm: '否',
        schema1: '是',
        schema2: '是',
      },
    ]
  }
  return [
    {
      feature: 'Custom component access cost',
      antd: '4.x low access cost',
      fusion: 'high',
      formik: 'low',
      finalForm: 'low',
      schemaForm: { v: 'high', tip: 'Because of coupling bootstrap' },
      hookForm: { v: 'high', tip: 'Because of coupling React Ref' },
      schema1: 'low',
      schema2: 'low',
    },
    {
      feature: 'performance',
      antd: { v: '4.x performance is better', tip: 'Only solved the value synchronization and accurate rendering' },
      fusion: 'bad',
      formik: 'bad',
      finalForm: {
        v: 'better',
        tip: 'But only solved the value synchronization and accurate rendering',
      },
      schemaForm: 'bad',
      hookForm: {
        v: 'good',
        tip: 'But only solved the value synchronization and accurate rendering',
      },
      schema1: {
        v: 'excellent',
        tip: 'Can solve the precise rendering in the linkage process',
      },
      schema2: {
        v: 'excellent',
        tip: 'Can solve the precise rendering in the linkage process',
      },
    },
    {
      feature: 'Whether to support dynamic rendering',
      antd: 'no',
      fusion: 'no',
      formik: 'no',
      finalForm: 'no',
      schemaForm: 'yes',
      hookForm: 'no',
      schema1: 'yes',
      schema2: 'yes',
    },
    {
      feature: 'Whether to use out of the box',
      antd: 'yes',
      fusion: 'yes',
      formik: 'no',
      finalForm: 'no',
      schemaForm: 'yes',
      hookForm: 'no',
      schema1: 'yes',
      schema2: 'yes',
    },
    {
      feature: 'Whether to support cross-terminal',
      antd: 'no',
      fusion: 'no',
      formik: 'no',
      finalForm: 'no',
      schemaForm: 'no',
      hookForm: 'no',
      schema1: 'yes',
      schema2: 'yes',
    },
    {
      feature: 'Development efficiency',
      antd: 'general',
      fusion: 'generalv',
      formik: 'general',
      finalForm: 'general',
      schemaForm: {
        v: 'low',
        tip: 'Source code development requires manual maintenance of JSON',
      },
      hookForm: 'general',
      schema1: 'high',
      schema2: 'high',
    },
    {
      feature: 'Learning cost',
      antd: 'easy',
      fusion: 'easy',
      formik: 'easy',
      finalForm: 'hard',
      schemaForm: 'hard',
      hookForm: 'easy',
      schema1: 'very hard',
      schema2: { v: 'hard', tip: 'The concept is drastically reduced' },
    },
    {
      feature: 'View code maintainability',
      antd: { v: 'bad', tip: 'Lots of conditional expressions' },
      fusion: { v: 'bad', tip: 'Lots of conditional expressions' },
      formik: { v: 'bad', tip: 'Lots of conditional expressions' },
      finalForm: { v: 'bad', tip: 'Lots of conditional expressions' },
      schemaForm: 'good',
      hookForm: { v: 'bad', tip: 'Lots of conditional expressions' },
      schema1: 'good',
      schema2: 'good',
    },
    {
      feature: 'Scenario-based packaging capabilities',
      antd: 'no',
      fusion: 'no',
      formik: 'no',
      finalForm: 'no',
      schemaForm: 'yes',
      hookForm: 'no',
      schema1: 'yes',
      schema2: 'yes',
    },
    {
      feature: 'Whether to support form preview',
      antd: 'no',
      fusion: 'yes',
      formik: 'no',
      finalForm: 'no',
      schemaForm: 'no',
      hookForm: 'no',
      schema1: 'yes',
      schema2: 'yes',
    },
  ]
})

function td(row: Record<string, Cell>, key: string) {
  return cellHtml(row[key] as Cell)
}
</script>

<template>
  <div class="compare-table-wrap">
    <table>
      <thead>
        <tr>
          <th v-for="c in cols" :key="c.key">{{ c.title }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in rows" :key="i">
          <td
            v-for="c in cols"
            :key="c.key"
            v-html="td(row, c.key)"
          />
        </tr>
      </tbody>
    </table>
  </div>
</template>
