<template>
  <FormProvider :form="form">
    <Field name="input" :component="[Input]" />
    <FormConsumer>
      <template #default="{ form }">
        {{ form.values.input }}
      </template>
    </FormConsumer>
  </FormProvider>
</template>

<script>
import { Input } from '@sue/design-web-vue'
import { createForm } from '@sue/schema-core'
import { FormProvider, Field, FormConsumer } from '@sue/schema-view-vue'
import '@sue/design-spec/reset.css'
import '@sue/design-web-vue/dist/sue.css'

export default {
  components: { FormProvider, Field, FormConsumer },
  data() {
    return {
      Input,
      form: createForm(),
    }
  },
}
</script>
