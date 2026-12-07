const field = (
  name: string,
  component: string,
  type?: string,
  props: any = {}
) => ({
  ...(type ? { type } : {}),
  title: name,
  'x-component': component,
  'x-decorator': 'FormItem',
  'x-decorator-props': { 'data-testid': name },
  'x-component-props': props,
})
export const initialValues = {
  auto: 'initial',
  mentions: '@Sue',
  rating: 2,
  slider: 25,
  range: [10, 30],
  segmented: 'a',
  color: '#1677ff',
  gradient: [
    { color: '#1677ff', percent: 0 },
    { color: '#52c41a', percent: 100 },
  ],
  search: 'query',
  otp: '',
  date: '2026-10-22',
  time: '12:30:00',
  dateRange: ['2026-10-21', '2026-10-23'],
  timeRange: ['09:00:00', '18:00:00'],
  upload: [],
  tabValue: 'Tab content',
  collapseValue: 'Collapse content',
  rows: [{ name: 'Alice' }, { name: 'Bob' }],
}
export const schema = {
  type: 'object',
  properties: {
    auto: {
      ...field('auto', 'AutoComplete', 'string'),
      enum: [{ label: 'Suggested', value: 'suggested' }],
    },
    mentions: field('mentions', 'Mentions', 'string', {
      options: [{ label: 'Sue', value: 'Sue' }],
    }),
    rating: field('rating', 'Rate', 'number'),
    slider: field('slider', 'Slider', 'number', { min: 0, max: 100 }),
    range: field('range', 'Slider', 'array', { range: true, min: 0, max: 100 }),
    segmented: {
      ...field('segmented', 'Segmented', 'string'),
      enum: [
        { label: 'Alpha', value: 'a' },
        { label: 'Beta', value: 'b' },
      ],
    },
    color: field('color', 'ColorPicker', 'string', {
      allowClear: true,
      showText: true,
    }),
    gradient: field('gradient', 'ColorPicker', undefined, {
      mode: ['single', 'gradient'],
      showText: true,
      allowClear: true,
    }),
    search: field('search', 'Input.Search', 'string', {
      onSearch: '{{onSearch}}',
    }),
    otp: field('otp', 'Input.OTP', 'string', {
      length: 4,
      mask: true,
      onChange: '{{onComplete}}',
    }),
    date: field('date', 'DatePicker', 'string'),
    time: field('time', 'TimePicker', 'string'),
    dateRange: field('dateRange', 'DatePicker.RangePicker', 'array'),
    timeRange: field('timeRange', 'TimePicker.RangePicker', 'array'),
    upload: field('upload', 'Upload', 'array', {
      beforeUpload: '{{beforeUpload}}',
    }),
    tabs: {
      type: 'void',
      'x-component': 'FormTab',
      properties: {
        first: {
          type: 'void',
          'x-component': 'FormTab.TabPane',
          'x-component-props': { tab: 'First' },
          properties: { tabValue: field('tabValue', 'Input', 'string') },
        },
        second: {
          type: 'void',
          'x-component': 'FormTab.TabPane',
          'x-component-props': { tab: 'Second' },
          properties: { secondValue: field('secondValue', 'Input', 'string') },
        },
      },
    },
    collapse: {
      type: 'void',
      'x-component': 'FormCollapse',
      properties: {
        details: {
          type: 'void',
          'x-component': 'FormCollapse.CollapsePanel',
          'x-component-props': { header: 'Details', key: 'details' },
          properties: {
            collapseValue: field('collapseValue', 'Input', 'string'),
          },
        },
      },
    },
    rows: {
      ...field('rows', 'ArrayTable', 'array', {
        resizableColumns: true,
        onResizeColumnEnd: '{{onResize}}',
        rowKey: 'name',
      }),
      items: {
        type: 'object',
        properties: {
          nameColumn: {
            type: 'void',
            'x-component': 'ArrayTable.Column',
            'x-component-props': {
              title: 'Name',
              width: 160,
              minWidth: 100,
              maxWidth: 240,
            },
            properties: { name: field('rowName', 'Input', 'string') },
          },
          operations: {
            type: 'void',
            'x-component': 'ArrayTable.Column',
            'x-component-props': {
              title: 'Actions',
              width: 160,
              resizable: false,
            },
            properties: {
              remove: {
                type: 'void',
                'x-component': 'ArrayTable.Remove',
                'x-component-props': { title: 'Remove row' },
              },
            },
          },
        },
      },
      properties: {
        add: {
          type: 'void',
          'x-component': 'ArrayTable.Addition',
          'x-component-props': { title: 'Add row' },
        },
      },
    },
  },
}
