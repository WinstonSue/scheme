<template>
  <FormProvider :form="form">
    <SchemaField>
      <SchemaObjectField
        name="custom"
        x-component="Custom"
        :x-component-props="{
          schema: {
            type: 'object',
            properties: {
              input: {
                type: 'string',
                'x-component': 'Input',
              },
            },
          },
        }"
      />
    </SchemaField>
  </FormProvider>
</template>

<script>
import { h } from 'vue'
import { Input } from '@sue/design-web-vue'
import { createForm } from '@sue/schema-core'
import { FormProvider, createSchemaField, RecursionField } from '@sue/schema-view-vue'
import '@sue/design-spec/reset.css'
import '@sue/design-web-vue/dist/sue.css'

// functional component in vue3
const Custom = (props) => {
  return h(RecursionField, {
    name: props.name,
    schema: props.schema,
    onlyRenderProperties: true,
  })
}

const { SchemaField, SchemaObjectField } = createSchemaField({
  components: {
    Custom,
    Input,
  },
})

export default {
  components: { FormProvider, SchemaField, SchemaObjectField },
  data() {
    return {
      form: createForm(),
    }
  },
}
</script>
