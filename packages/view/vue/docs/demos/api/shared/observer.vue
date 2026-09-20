<template>
  <FormProvider :form="form">
    <Space>
      <Field
        name="name"
        title="Name"
        required
        :component="[Input, { placeholder: 'Please Input' }]"
      />
      <FormPreviewer />
    </Space>
  </FormProvider>
</template>

<script>
import { defineComponent, h } from 'vue'
import { createForm } from '@sue/schema-core'
import { FormProvider, Field, useForm } from '@sue/schema-view-vue'
import { observer } from '@sue/schema-view-vue'
import { Input, Space } from '@sue/design-web-vue'
import '@sue/design-spec/reset.css'
import '@sue/design-web-vue/dist/sue.css'

const FormPreviewer = observer(
  defineComponent({
    name: 'FormPreviewer',
    setup() {
      const formRef = useForm()
      return () => {
        const form = formRef.value
        return h('div', [JSON.stringify(form.values)])
      }
    },
  })
)

export default {
  components: {
    FormProvider,
    Field,
    FormPreviewer,
    Space,
  },
  data() {
    const form = createForm({ validateFirst: true })
    return {
      Input,
      form,
    }
  },
}
</script>
