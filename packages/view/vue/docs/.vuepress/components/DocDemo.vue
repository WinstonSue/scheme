<template>
  <div class="doc-demo">
    <ClientOnly>
      <component :is="resolved" v-if="resolved" />
      <p v-else class="doc-demo-missing">Demo not found: {{ demoPath }}</p>
    </ClientOnly>
  </div>
</template>

<script>
// eslint-disable-next-line no-undef
const ctx = require.context('../../demos', true, /\.vue$/)
const demoMap = {}
ctx.keys().forEach((k) => {
  const key = k.replace(/^\.\//, '').replace(/\.vue$/, '')
  demoMap[key] = ctx(k).default
})

export default {
  name: 'DocDemo',
  props: {
    demoPath: {
      type: String,
      required: true,
    },
  },
  computed: {
    resolved() {
      return demoMap[this.demoPath] || null
    },
  },
}
</script>

<style scoped>
.doc-demo {
  margin: 16px 0;
}
.doc-demo-missing {
  color: #d4380d;
  padding: 12px;
  background: #fff2e8;
  border-radius: 4px;
}
</style>
