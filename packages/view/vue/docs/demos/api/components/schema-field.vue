<template>
  <FormProvider :form="form">
    <SchemaField>
      <SchemaStringField name="input" x-component="Input" />
    </SchemaField>
  </FormProvider>
</template>

<script>
import { Input } from '@sue/design-web-vue'
import { createForm } from '@sue/schema-core'
import { FormProvider, createSchemaField } from '@sue/schema-view-vue'
import '@sue/design-spec/reset.css'
import '@sue/design-web-vue/dist/sue.css'

const { SchemaField, SchemaStringField } = createSchemaField({
  components: {
    Input,
  },
})

export default {
  components: { FormProvider, SchemaField, SchemaStringField },
  data() {
    return {
      form: createForm(),
    }
  },
}
</script>
