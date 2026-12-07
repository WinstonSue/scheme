import type { GetProps, TableProps } from '@w-sue/design-web-react'
import { Checkbox, DatePicker, Input, Table, Upload } from '@w-sue/design-web-react'

export type ColumnProps<T = any> = NonNullable<TableProps<T>['columns']>[number]
export type CheckboxGroupProps = GetProps<typeof Checkbox.Group>
export type RangePickerProps = GetProps<typeof DatePicker.RangePicker>
export type TextAreaProps = GetProps<typeof Input.TextArea>
export type PasswordProps = GetProps<typeof Input.Password>
export type SearchProps = GetProps<typeof Input.Search>
export type DefaultOptionType = Record<string, any>
export type UploadChangeParam = Parameters<
  NonNullable<GetProps<typeof Upload>['onChange']>
>[0]
export type DraggerProps = GetProps<typeof Upload.Dragger>
export type TabPaneProps = {
  key?: React.Key
  tab?: React.ReactNode
  forceRender?: boolean
  closable?: boolean
  [key: string]: any
}

export type { Table, Input }
