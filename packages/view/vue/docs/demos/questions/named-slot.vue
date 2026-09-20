<template>
  <FormProvider :form="form">
    <SchemaField :schema="schema" />
  </FormProvider>
</template>

<script>
import { h } from 'vue'
import { Input } from '@sue/design-web-vue'
import { UserOutlined } from '../icons'
import { createForm } from '@sue/schema-core'
import { FormProvider, createSchemaField } from '@sue/schema-view-vue'
import '@sue/design-spec/reset.css'
import '@sue/design-web-vue/dist/sue.css'

const { SchemaField } = createSchemaField({
  components: {
    Input,
  },
})

const PrefixIcon = () => {
  return h(UserOutlined)
}

const schema = {
  type: 'object',
  properties: {
    input: {
      type: 'string',
      'x-component': 'Input',
      'x-content': {
        prefix: PrefixIcon,
      },
    },
  },
}

export default {
  components: { FormProvider, SchemaField },
  data() {
    return {
      form: createForm(),
      schema,
    }
  },
}
</script>
