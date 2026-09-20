<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import SectionBlock from './SectionBlock.vue'

const { lang } = useData()

const isZh = computed(() => lang.value === 'zh-CN')

const t = computed(() =>
  isZh.value
    ? {
        s2: '拖拽搭建，高效开发',
        s3: '纯净内核，更易扩展',
        coreImg:
          '//img.alicdn.com/imgextra/i3/O1CN01iEwHrP1NUw84xTded_!!6000000001574-2-tps-1939-1199.svg',
      }
    : {
        s2: 'Form Builder, Efficient Development',
        s3: 'Pure Core, More Extensibility',
        coreImg:
          '//img.alicdn.com/imgextra/i4/O1CN019qbf1b1ChnTfT9x3X_!!6000000000113-2-tps-1939-1199.svg',
      }
)
</script>

<template>
  <ClientOnly>
    <SectionBlock
      :title="t.s2"
      title-padding-bottom="140px"
      margin-top="140px"
      :body-scale="1.2"
    >
      <a href="/guide/form-builder" rel="noreferrer">
        <img
          src="//img.alicdn.com/imgextra/i2/O1CN01eI9FLz22tZek2jv7E_!!6000000007178-2-tps-3683-2272.png"
          alt="Designable"
        />
      </a>
    </SectionBlock>

    <SectionBlock
      :title="t.s3"
      title-padding-bottom="100px"
      margin-top="140px"
    >
      <img :src="t.coreImg" alt="Core" />
    </SectionBlock>
  </ClientOnly>
</template>
