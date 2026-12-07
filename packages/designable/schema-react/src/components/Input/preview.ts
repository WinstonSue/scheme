import React from 'react'
import { Input as SchemaInput } from '@w-sue/schema-extend-react'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { createFieldSchema } from '../Field'
import { AllSchemas } from '../../schemas'
import { AllLocales } from '../../locales'

export const Input: DnFC<React.ComponentProps<typeof SchemaInput>> =
  SchemaInput

Input.Behavior = createBehavior(
  {
    name: 'Input',
    extends: ['Field'],
    selector: (node) => node.props['x-component'] === 'Input',
    designerProps: {
      propsSchema: createFieldSchema(AllSchemas.Input),
    },
    designerLocales: AllLocales.Input,
  },
  {
    name: 'Input.TextArea',
    extends: ['Field'],
    selector: (node) => node.props['x-component'] === 'Input.TextArea',
    designerProps: {
      propsSchema: createFieldSchema(AllSchemas.Input.TextArea),
    },
    designerLocales: AllLocales.TextArea,
  }
)

Input.Resource = createResource(
  {
    icon: 'InputSource',
    elements: [
      {
        componentName: 'Field',
        props: {
          type: 'string',
          title: 'Input',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
        },
      },
    ],
  },
  {
    icon: 'TextAreaSource',
    elements: [
      {
        componentName: 'Field',
        props: {
          type: 'string',
          title: 'TextArea',
          'x-decorator': 'FormItem',
          'x-component': 'Input.TextArea',
        },
      },
    ],
  }
)

Input.Behavior = [...Input.Behavior, ...createBehavior(
  ...['Search', 'OTP'].map((variant) => ({
    name: `Input.${variant}`, extends: ['Field'],
    selector: (node) => node.props['x-component'] === `Input.${variant}`,
    designerProps: { propsSchema: createFieldSchema(AllSchemas.Input[variant]) },
    designerLocales: AllLocales[variant === 'OTP' ? 'InputOTP' : 'InputSearch'],
  }))
)]
Input.Resource = [...Input.Resource, ...createResource(
  ...['Search', 'OTP'].map((variant) => ({
    icon: 'InputSource', elements: [{ componentName: 'Field', props: {
      type: 'string', title: `Input ${variant}`, 'x-decorator': 'FormItem', 'x-component': `Input.${variant}`,
    } }],
  }))
)]
