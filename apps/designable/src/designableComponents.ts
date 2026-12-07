import { GlobalRegistry } from '@designable/core'
import {
  Form,
  Field,
  AutoComplete,
  Mentions,
  Segmented,
  ColorPicker,
  Input,
  Select,
  TreeSelect,
  Cascader,
  Radio,
  Checkbox,
  Slider,
  Rate,
  NumberPicker,
  Transfer,
  Password,
  DatePicker,
  TimePicker,
  Upload,
  Switch,
  Text,
  Card,
  ArrayCards,
  ObjectContainer,
  ArrayTable,
  Space,
  FormTab,
  FormCollapse,
  FormLayout,
  FormGrid,
} from '@designable/schema-react'

/** Designable source catalog aligned with @designable/schema-react */
export const designableComponents = {
  Form,
  Field,
  AutoComplete,
  Mentions,
  Segmented,
  ColorPicker,
  Input,
  Select,
  TreeSelect,
  Cascader,
  Radio,
  Checkbox,
  Slider,
  Rate,
  NumberPicker,
  Transfer,
  Password,
  DatePicker,
  TimePicker,
  Upload,
  Switch,
  Text,
  Card,
  ArrayCards,
  ArrayTable,
  Space,
  FormTab,
  FormCollapse,
  FormGrid,
  FormLayout,
  ObjectContainer,
}

/** ResourceWidget 分组，顺序与 playground 一致 */
export const resourceInputSources = [
  AutoComplete,
  Mentions,
  Segmented,
  ColorPicker,
  Input,
  Password,
  NumberPicker,
  Rate,
  Slider,
  Select,
  TreeSelect,
  Cascader,
  Transfer,
  Checkbox,
  Radio,
  DatePicker,
  TimePicker,
  Upload,
  Switch,
  ObjectContainer,
]

export const resourceLayoutSources = [
  Card,
  FormGrid,
  FormTab,
  FormLayout,
  FormCollapse,
  Space,
]

export const resourceArraySources = [ArrayCards, ArrayTable]

export const resourceDisplaySources = [Text]

export function registerDesignableSourceLocales() {
  GlobalRegistry.registerDesignerLocales({
    'zh-CN': {
      sources: {
        Inputs: '输入控件',
        Layouts: '布局组件',
        Arrays: '自增组件',
        Displays: '展示组件',
      },
    },
    'en-US': {
      sources: {
        Inputs: 'Inputs',
        Layouts: 'Layouts',
        Arrays: 'Arrays',
        Displays: 'Displays',
      },
    },
    'ko-KR': {
      sources: {
        Inputs: '입력',
        Layouts: '레이아웃',
        Arrays: '배열',
        Displays: '디스플레이',
      },
    },
  })
}
