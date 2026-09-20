<script setup lang="ts">
defineProps<{
  title: string
  titlePaddingBottom?: string
  marginTop?: string
  bodyScale?: number
}>()
</script>

<template>
  <section
    class="site-section"
    :style="marginTop ? { marginTop } : undefined"
  >
    <div
      class="site-section-title"
      :style="
        titlePaddingBottom ? { paddingBottom: titlePaddingBottom } : undefined
      "
    >
      {{ title }}
    </div>
    <div
      class="site-section-body"
      :style="{ transform: `scale(${bodyScale ?? 1})` }"
    >
      <slot />
    </div>
  </section>
</template>
