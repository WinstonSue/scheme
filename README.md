English | [简体中文](./README.zh-cn.md)

# Schema

JSON Schema driven form solution for React 19+ and Vue 3.5+, with Sue Design Web components.

## Background

In React, the whole tree rendering performance problem of the form is very obvious in the controlled mode. Especially for the scene of data linkage, it is easy to cause the page to be stuck. To solve this problem, we have distributed the management of the state of each form field, which significantly improves the performance of the form operations. At the same time, we deeply integrate the JSON Schema protocol to help you solve the problem of back-end driven form rendering quickly.

## Requirements

- **React:** 19.0.0 or higher
- **Vue:** 3.5.0 or higher
- **Node.js:** 14.0.0 or higher

> **Note:** This project requires React 19+ and Vue 3.5+. If you need to use older React versions, please use v0.0.1.

## Features

- Designable: quickly develop forms through Form Builder
- High performance: fields managed independently, rather than rerendering the whole tree
- Integrated Sue Design Web components work out of the box
- JSON Schema applied for BackEnd. JSchema applied for FrontEnd. Two paradigms can be converted to each other
- Side effects are managed independently, making form data linkages easier
- Override most complicated form layout use cases
