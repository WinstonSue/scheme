import React from 'react'
import { renderSandboxContent } from '@designable/react-sandbox'
import { FormItem, Input } from '@w-sue/schema-extend-react'
renderSandboxContent(() => (
  <FormItem label="Sandbox" data-testid="sandbox-field">
    <Input value="Sandbox input" />
  </FormItem>
))
