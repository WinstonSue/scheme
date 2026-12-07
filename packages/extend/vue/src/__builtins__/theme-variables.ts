const keys: Record<string, string> = {
  'font-size-base': 'fontSize',
  'font-size-sm': 'fontSizeSM',
  'font-size-lg': 'fontSizeLG',
  'height-base': 'controlHeight',
  'height-sm': 'controlHeightSM',
  'height-lg': 'controlHeightLG',
  'form-item-margin-bottom': 'marginLG',
  'background-color-light': 'colorFillAlter',
  'heading-color': 'colorTextHeading',
  'text-color': 'colorText',
  'text-color-secondary': 'colorTextSecondary',
  'error-color': 'colorError',
  'warning-color': 'colorWarning',
  'success-color': 'colorSuccess',
  'primary-color': 'colorPrimary',
  'primary-5': 'colorPrimaryHover',
  'border-color-base': 'colorBorder',
  'border-color-split': 'colorBorderSecondary',
  'disabled-color': 'colorTextDisabled',
  'component-background': 'colorBgContainer',
  'card-background': 'colorBgContainer',
  'form-warning-input-bg': 'colorWarningBg',
  'form-error-input-bg': 'colorErrorBg',
  'border-radius-base': 'borderRadius',
  'padding-xs': 'paddingXS',
  'padding-sm': 'paddingSM',
  'margin-xs': 'marginXS',
  'box-shadow': 'boxShadowSecondary',
  'font-family': 'fontFamily',
}
export const schemaThemeVariables = (
  token: Record<string, any>
): Record<string, string> =>
  Object.fromEntries(
    Object.entries(keys).map(([name, key]) => [
      `--schema-${name}`,
      typeof token[key] === 'number' ? `${token[key]}px` : token[key],
    ])
  )
