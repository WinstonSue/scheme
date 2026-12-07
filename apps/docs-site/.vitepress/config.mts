import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const docsSiteRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
)

const coreLibItems = [
  { text: '@w-sue/schema-core', link: '/api/core' },
  { text: 'Expression compiler', link: '/guide/expressions' },
  { text: '@w-sue/schema-view-react', link: '/api/view' },
  { text: '@w-sue/schema-view-vue', link: '/api/view' },
]

const coreLibItemsZh = [
  { text: '@w-sue/schema-core', link: '/zh/api/core' },
  { text: '表达式编译器', link: '/zh/guide/expressions' },
  { text: '@w-sue/schema-view-react', link: '/zh/api/view' },
  { text: '@w-sue/schema-view-vue', link: '/zh/api/view' },
]

const ecologyItems = [
  { text: '@w-sue/schema-extend-react', link: '/api/extend' },
  { text: '@w-sue/schema-extend-vue', link: '/api/extend' },
  { text: 'npm registries', link: '/guide/private-registry' },
]

const ecologyItemsZh = [
  { text: '@w-sue/schema-extend-react', link: '/zh/api/extend' },
  { text: '@w-sue/schema-extend-vue', link: '/zh/api/extend' },
  { text: 'npm 仓库', link: '/zh/guide/private-registry' },
]

const toolsItems = [
  { text: 'Schema Designer', link: '/api/designable' },
  { text: 'Form Builder Guide', link: '/guide/form-builder' },
]

const toolsItemsZh = [
  { text: 'Schema 设计器', link: '/zh/api/designable' },
  { text: '表单设计器开发指南', link: '/zh/guide/form-builder' },
]

const sidebarGuideEn = [
  { text: 'Introduction', link: '/guide/' },
  { text: 'How to learn Schema', link: '/guide/learn-schema' },
  { text: 'Quick start', link: '/guide/quick-start' },
  { text: 'npm registries', link: '/guide/private-registry' },
  { text: 'Expressions', link: '/guide/expressions' },
  { text: 'Breaking changes', link: '/guide/breaking-changes' },
  { text: 'Migration', link: '/guide/migration' },
  { text: 'V2 Upgrade Guide', link: '/guide/upgrade' },
  { text: 'Form Builder Guide', link: '/guide/form-builder' },
  {
    text: 'API',
    collapsed: false,
    items: [
      { text: 'Overview', link: '/api/' },
      { text: 'Core', link: '/api/core' },
      { text: 'View', link: '/api/view' },
      { text: 'Extend', link: '/api/extend' },
      { text: 'Designable', link: '/api/designable' },
    ],
  },
  {
    text: 'Scenes',
    collapsed: false,
    items: [
      { text: 'Login&Signup', link: '/guide/scenes/login-register' },
      { text: 'Query List', link: '/guide/scenes/query-list' },
      { text: 'Edit&Details', link: '/guide/scenes/edit-detail' },
      { text: 'Dialog&Drawer', link: '/guide/scenes/dialog-drawer' },
      { text: 'Step Form', link: '/guide/scenes/step-form' },
      { text: 'Tab Form', link: '/guide/scenes/tab-form' },
      { text: 'More Scenes', link: '/guide/scenes/more' },
    ],
  },
  {
    text: 'Advanced Guide',
    collapsed: false,
    items: [
      { text: 'Form Validation', link: '/guide/advanced/validate' },
      { text: 'Form Layout', link: '/guide/advanced/layout' },
      { text: 'Asynchronous Data Sources', link: '/guide/advanced/async' },
      { text: 'Form Controlled', link: '/guide/advanced/controlled' },
      { text: 'Linkage Logic', link: '/guide/advanced/linkages' },
      { text: 'Calculator', link: '/guide/advanced/calculator' },
      { text: 'Custom Components', link: '/guide/advanced/custom' },
      {
        text: 'Front-end and back-end data compatibility solution',
        link: '/guide/advanced/destructor',
      },
      { text: 'Manage Business Logic', link: '/guide/advanced/business-logic' },
      { text: 'Pack on demand', link: '/guide/advanced/build' },
    ],
  },
]

const sidebarGuideZh = [
  { text: '介绍', link: '/zh/guide/' },
  { text: '如何学习 Schema', link: '/zh/guide/learn-schema' },
  { text: '快速开始', link: '/zh/guide/quick-start' },
  { text: 'npm 仓库', link: '/zh/guide/private-registry' },
  { text: '表达式', link: '/zh/guide/expressions' },
  { text: '破坏性变更', link: '/zh/guide/breaking-changes' },
  { text: '迁移说明', link: '/zh/guide/migration' },
  { text: 'V2升级指南', link: '/zh/guide/upgrade' },
  { text: '表单设计器开发指南', link: '/zh/guide/form-builder' },
  {
    text: 'API',
    collapsed: false,
    items: [
      { text: '概览', link: '/zh/api/' },
      { text: '核心', link: '/zh/api/core' },
      { text: '视图', link: '/zh/api/view' },
      { text: '扩展', link: '/zh/api/extend' },
      { text: '设计器', link: '/zh/api/designable' },
    ],
  },
  {
    text: '场景案例',
    collapsed: false,
    items: [
      { text: '登录注册', link: '/zh/guide/scenes/login-register' },
      { text: '查询列表', link: '/zh/guide/scenes/query-list' },
      { text: '编辑详情', link: '/zh/guide/scenes/edit-detail' },
      { text: '弹窗与抽屉', link: '/zh/guide/scenes/dialog-drawer' },
      { text: '分步表单', link: '/zh/guide/scenes/step-form' },
      { text: '选项卡/手风琴表单', link: '/zh/guide/scenes/tab-form' },
      { text: '更多场景', link: '/zh/guide/scenes/more' },
    ],
  },
  {
    text: '进阶指南',
    collapsed: false,
    items: [
      { text: '实现表单校验', link: '/zh/guide/advanced/validate' },
      { text: '实现表单布局', link: '/zh/guide/advanced/layout' },
      { text: '实现异步数据源', link: '/zh/guide/advanced/async' },
      { text: '实现表单受控', link: '/zh/guide/advanced/controlled' },
      { text: '实现联动逻辑', link: '/zh/guide/advanced/linkages' },
      { text: '实现联动计算器', link: '/zh/guide/advanced/calculator' },
      { text: '实现自定义组件', link: '/zh/guide/advanced/custom' },
      { text: '前后端数据差异兼容方案', link: '/zh/guide/advanced/destructor' },
      { text: '管理业务逻辑', link: '/zh/guide/advanced/business-logic' },
      { text: '按需打包', link: '/zh/guide/advanced/build' },
    ],
  },
]

export default defineConfig({
  title: 'Schema',
  description: 'JSON Schema driven form solution',
  srcDir: './docs',
  // Keep build output inside this app; do not write to repo root.
  outDir: './dist',
  srcExclude: ['**/functions/**', '**/site/**'],
  cleanUrls: false,
  lastUpdated: true,
  ignoreDeadLinks: [
    /^https?:\/\/localhost/,
    /^\/\.netlify\//,
  ],
  markdown: {
    config(md) {
      const defaultCodeInline = md.renderer.rules.code_inline
      if (defaultCodeInline) {
        md.renderer.rules.code_inline = (...args) => {
          const html = defaultCodeInline(...args)
          return html.replace('<code', '<code v-pre')
        }
      }
    },
  },
  vite: {
    plugins: [
      {
        name: 'escape-schema-mustaches',
        enforce: 'pre',
        transform(code, id) {
          if (!id.endsWith('.md')) return
          const escaped = code
            .split(/(```[\s\S]*?```)/g)
            .map((chunk) =>
              chunk.startsWith('```')
                ? chunk
                : chunk.replace(/\{\{/g, "{'{{'}").replace(/\}\}/g, "{'}}'}")
            )
            .join('')
          return escaped === code ? undefined : escaped
        },
      },
    ],
    resolve: {
      dedupe: ['vue'],
      alias: [
        {
          find: /^vue$/,
          replacement: path.resolve(
            docsSiteRoot,
            'node_modules/vue/dist/vue.runtime.esm-bundler.js',
          ),
        },
        {
          find: /^vue\/server-renderer$/,
          replacement: path.resolve(
            docsSiteRoot,
            'node_modules/@vue/server-renderer/dist/server-renderer.esm-bundler.js',
          ),
        },
      ],
    },
    ssr: {
      noExternal: ['vue', '@vue/server-renderer'],
    },
  },
  head: [
    [
      'link',
      {
        rel: 'icon',
        href: '//img.alicdn.com/imgextra/i3/O1CN01XtT3Tv1Wd1b5hNVKy_!!6000000002810-55-tps-360-360.svg',
      },
    ],
  ],
  locales: {
    root: {
      label: 'English',
      lang: 'en',
      link: '/',
      title: 'Schema',
      themeConfig: {
        logo: '//img.alicdn.com/imgextra/i2/O1CN01Kq3OHU1fph6LGqjIz_!!6000000004056-55-tps-1141-150.svg',
        nav: [
          { text: 'Guide', link: '/guide/' },
          { text: 'API', link: '/api/' },
          { text: 'Basic Core Library', items: coreLibItems },
          { text: 'Component Ecology', items: ecologyItems },
          { text: 'Tools', items: toolsItems },
        ],
        sidebar: {
          '/guide/': sidebarGuideEn,
          '/api/': sidebarGuideEn,
        },
      },
    },
    zh: {
      label: '中文',
      lang: 'zh-CN',
      link: '/zh/',
      title: 'Schema',
      themeConfig: {
        logo: '//img.alicdn.com/imgextra/i2/O1CN01Kq3OHU1fph6LGqjIz_!!6000000004056-55-tps-1141-150.svg',
        nav: [
          { text: '指南', link: '/zh/guide/' },
          { text: 'API', link: '/zh/api/' },
          { text: '基础核心库', items: coreLibItemsZh },
          { text: '组件生态', items: ecologyItemsZh },
          { text: '工具', items: toolsItemsZh },
        ],
        sidebar: {
          '/zh/guide/': sidebarGuideZh,
          '/zh/api/': sidebarGuideZh,
        },
      },
    },
  },
})
