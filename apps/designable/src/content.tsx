import React from 'react'
import { ComponentTreeWidget } from '@designable/react'
import '@sue/design-web-react/dist/sue.css'
import { designableComponents } from './designableComponents'

export const Content = () => (
  <ComponentTreeWidget components={designableComponents} />
)
