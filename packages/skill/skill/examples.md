# @w-sue/schema-* JSON Schema 场景示例

## 示例 1：基础对象表单

包含 string / number / boolean / date 类型字段，配合 `FormItem` 装饰器和常见组件。

```json
{
  "type": "object",
  "properties": {
    "username": {
      "type": "string",
      "title": "用户名",
      "required": true,
      "maxLength": 20,
      "x-decorator": "FormItem",
      "x-component": "Input",
      "x-component-props": {
        "placeholder": "请输入用户名"
      }
    },
    "age": {
      "type": "number",
      "title": "年龄",
      "minimum": 0,
      "maximum": 150,
      "x-decorator": "FormItem",
      "x-component": "NumberPicker"
    },
    "gender": {
      "type": "string",
      "title": "性别",
      "enum": [
        { "label": "男", "value": "male" },
        { "label": "女", "value": "female" }
      ],
      "x-decorator": "FormItem",
      "x-component": "Select"
    },
    "birthday": {
      "type": "date",
      "title": "生日",
      "x-decorator": "FormItem",
      "x-component": "DatePicker"
    },
    "active": {
      "type": "boolean",
      "title": "启用",
      "default": true,
      "x-decorator": "FormItem",
      "x-component": "Switch"
    },
    "email": {
      "type": "string",
      "title": "邮箱",
      "format": "email",
      "x-decorator": "FormItem",
      "x-component": "Input"
    },
    "bio": {
      "type": "string",
      "title": "简介",
      "maxLength": 200,
      "x-decorator": "FormItem",
      "x-component": "Input.TextArea",
      "x-component-props": {
        "rows": 4
      }
    }
  }
}
```

---

## 示例 2：被动联动（依赖其他字段控制自身状态）

`target` 字段监听 `source` 字段的值，在 `source === 'show'` 时显示，否则隐藏。

```json
{
  "type": "object",
  "properties": {
    "showExtra": {
      "type": "string",
      "title": "是否显示附加字段",
      "enum": [
        { "label": "显示", "value": "show" },
        { "label": "隐藏", "value": "hide" }
      ],
      "default": "hide",
      "x-decorator": "FormItem",
      "x-component": "Select"
    },
    "extraField": {
      "type": "string",
      "title": "附加字段",
      "x-decorator": "FormItem",
      "x-component": "Input",
      "x-reactions": {
        "dependencies": ["showExtra"],
        "when": "{{ $deps[0] === 'show' }}",
        "fulfill": {
          "state": { "visible": true }
        },
        "otherwise": {
          "state": { "visible": false }
        }
      }
    },
    "dynamicLabel": {
      "type": "string",
      "title": "动态组件",
      "x-decorator": "FormItem",
      "x-component": "Input",
      "x-reactions": {
        "dependencies": ["showExtra"],
        "fulfill": {
          "schema": {
            "x-component-props": {
              "placeholder": "{{ $deps[0] === 'show' ? '请输入附加内容' : '请输入' }}"
            }
          }
        }
      }
    }
  }
}
```

---

## 示例 3：主动联动（控制其他字段状态）

`role` 字段根据自身值主动控制 `adminPanel` 和 `userPanel` 的显隐。

```json
{
  "type": "object",
  "properties": {
    "role": {
      "type": "string",
      "title": "角色",
      "enum": [
        { "label": "管理员", "value": "admin" },
        { "label": "普通用户", "value": "user" }
      ],
      "x-decorator": "FormItem",
      "x-component": "Select",
      "x-reactions": [
        {
          "when": "{{ $self.value === 'admin' }}",
          "target": "adminPanel",
          "fulfill": { "state": { "visible": true } },
          "otherwise": { "state": { "visible": false } }
        },
        {
          "when": "{{ $self.value === 'user' }}",
          "target": "userPanel",
          "fulfill": { "state": { "visible": true } },
          "otherwise": { "state": { "visible": false } }
        }
      ]
    },
    "adminPanel": {
      "type": "void",
      "title": "管理员配置",
      "x-visible": false,
      "x-decorator": "FormItem",
      "x-component": "Card",
      "properties": {
        "permissions": {
          "type": "string",
          "title": "权限组",
          "x-decorator": "FormItem",
          "x-component": "Select",
          "x-component-props": { "mode": "multiple" },
          "enum": [
            { "label": "读取", "value": "read" },
            { "label": "写入", "value": "write" },
            { "label": "删除", "value": "delete" }
          ]
        }
      }
    },
    "userPanel": {
      "type": "void",
      "title": "用户配置",
      "x-visible": false,
      "x-decorator": "FormItem",
      "x-component": "Card",
      "properties": {
        "nickname": {
          "type": "string",
          "title": "昵称",
          "x-decorator": "FormItem",
          "x-component": "Input"
        }
      }
    }
  }
}
```

---

## 示例 4：void 布局容器 + 嵌套数组

使用 `void` 类型实现分组卡片布局，并包含一个自增列表（`type: array`）。

```json
{
  "type": "object",
  "properties": {
    "basicInfo": {
      "type": "void",
      "title": "基本信息",
      "x-component": "Card",
      "x-component-props": { "style": { "marginBottom": 16 } },
      "properties": {
        "name": {
          "type": "string",
          "title": "姓名",
          "required": true,
          "x-decorator": "FormItem",
          "x-component": "Input"
        },
        "phone": {
          "type": "string",
          "title": "手机号",
          "x-validator": "phone",
          "x-decorator": "FormItem",
          "x-component": "Input"
        }
      }
    },
    "addressList": {
      "type": "array",
      "title": "地址列表",
      "x-decorator": "FormItem",
      "x-component": "ArrayTable",
      "x-component-props": {
        "pagination": { "pageSize": 5 }
      },
      "items": {
        "type": "object",
        "properties": {
          "column1": {
            "type": "void",
            "x-component": "ArrayTable.Column",
            "x-component-props": { "title": "省份" },
            "properties": {
              "province": {
                "type": "string",
                "x-decorator": "FormItem",
                "x-component": "Input"
              }
            }
          },
          "column2": {
            "type": "void",
            "x-component": "ArrayTable.Column",
            "x-component-props": { "title": "城市" },
            "properties": {
              "city": {
                "type": "string",
                "x-decorator": "FormItem",
                "x-component": "Input"
              }
            }
          },
          "column3": {
            "type": "void",
            "x-component": "ArrayTable.Column",
            "x-component-props": { "title": "是否默认", "width": 100 },
            "properties": {
              "isDefault": {
                "type": "boolean",
                "x-decorator": "FormItem",
                "x-component": "Switch"
              }
            }
          },
          "operations": {
            "type": "void",
            "x-component": "ArrayTable.Column",
            "x-component-props": { "title": "操作", "width": 80 },
            "properties": {
              "remove": {
                "type": "void",
                "x-component": "ArrayTable.Remove"
              }
            }
          }
        }
      },
      "properties": {
        "add": {
          "type": "void",
          "x-component": "ArrayTable.Addition",
          "title": "添加地址"
        }
      }
    }
  }
}
```

---

## 示例 5：$ref 复用 Schema 片段

```json
{
  "definitions": {
    "ContactInfo": {
      "type": "object",
      "properties": {
        "phone": {
          "type": "string",
          "title": "电话",
          "x-validator": "phone",
          "x-decorator": "FormItem",
          "x-component": "Input"
        },
        "email": {
          "type": "string",
          "title": "邮箱",
          "format": "email",
          "x-decorator": "FormItem",
          "x-component": "Input"
        }
      }
    }
  },
  "type": "object",
  "properties": {
    "primaryContact": {
      "$ref": "#/definitions/ContactInfo"
    },
    "emergencyContact": {
      "$ref": "#/definitions/ContactInfo"
    }
  }
}
```

---

## 示例 6：复杂校验

```json
{
  "type": "object",
  "properties": {
    "password": {
      "type": "string",
      "title": "密码",
      "x-decorator": "FormItem",
      "x-component": "Password",
      "x-validator": [
        { "required": true, "message": "请输入密码" },
        { "min": 8, "message": "密码至少8位" },
        {
          "validator": "{{ (value) => /[A-Z]/.test(value) ? '' : '需包含大写字母' }}"
        }
      ]
    },
    "confirmPassword": {
      "type": "string",
      "title": "确认密码",
      "x-decorator": "FormItem",
      "x-component": "Password",
      "x-validator": {
        "validator": "{{ (value, rule, ctx) => value !== ctx.field.query('password').value() ? '两次密码不一致' : '' }}"
      }
    },
    "website": {
      "type": "string",
      "title": "个人网站",
      "format": "url",
      "x-decorator": "FormItem",
      "x-component": "Input",
      "x-component-props": { "placeholder": "https://example.com" }
    }
  }
}
```

---

## 示例 7：`run` 执行复杂联动逻辑

当联动逻辑较复杂时，使用 `fulfill.run` 字符串作为函数体执行（可访问 `$self`、`$form` 等变量）：

```json
{
  "type": "object",
  "properties": {
    "orderType": {
      "type": "string",
      "title": "订单类型",
      "enum": [
        { "label": "线上", "value": "online" },
        { "label": "线下", "value": "offline" }
      ],
      "x-decorator": "FormItem",
      "x-component": "Select",
      "x-reactions": {
        "effects": ["onFieldValueChange"],
        "fulfill": {
          "run": "$form.setFieldState('deliveryMethod', state => { state.dataSource = $self.value === 'online' ? [{ label: '快递', value: 'express' }, { label: '电子邮件', value: 'email' }] : [{ label: '自提', value: 'pickup' }, { label: '上门', value: 'delivery' }] })"
        }
      }
    },
    "deliveryMethod": {
      "type": "string",
      "title": "配送方式",
      "x-decorator": "FormItem",
      "x-component": "Select"
    }
  }
}
```
