<template>
  <FormProvider :form="form">
    <Space>
      <Field name="input" :component="[Input]" />
      <Field name="custom" :component="[Custom]" />
    </Space>
  </FormProvider>
</template>

<script>
import { defineComponent, h } from 'vue'
import { createForm } from '@w-sue/schema-core'
import { FormProvider, Field, useForm } from '@w-sue/schema-view-vue'
import { observer } from '@w-sue/schema-view-vue'
import { Input, Space } from '@w-sue/design-web-vue'
import '@w-sue/design-spec/reset.css'
import '@w-sue/design-web-vue/dist/sue.css'

const Custom = observer(
  defineComponent({
    setup() {
      const formRef = useForm()
      return () => {
        const form = formRef.value
        return h('div', {}, [form.values.input])
      }
    },
  })
)

export default {
  components: {
    FormProvider,
    Field,
    Space,
  },
  data() {
    const form = createForm({ validateFirst: true })
    return {
      Input,
      Custom,
      form,
    }
  },
}
</script>
