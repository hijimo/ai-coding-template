# DynamicForm 动态表单组件

基于 Ant Design Form 组件的动态表单，支持根据 JSON 数据动态生成表单项。

## 功能特性

- 🚀 基于 Ant Design Form 组件，继承所有原生功能
- 📝 支持多种表单控件类型（输入框、选择器、时间选择器等）
- 🔧 根据字段类型自动渲染对应的表单控件
- ⚡ 支持必填字段自动排序
- 💡 支持顶部提示信息显示
- 🎯 完整的 TypeScript 类型支持

## 基本用法

```tsx
import React from 'react';
import { Button } from 'antd';
import DynamicForm from '@/components/DynamicForm';
import type { DynamicFormField } from '@/types';

const Example: React.FC = () => {
  const jsonData: Record<string, DynamicFormField> = {
    username: {
      label: '用户名',
      type: 'string',
      required: true,
      placeholder: '请输入用户名',
    },
    email: {
      label: '邮箱',
      type: 'string',
      required: false,
      placeholder: '请输入邮箱地址',
    },
    age: {
      label: '年龄',
      type: 'number',
      required: true,
      placeholder: '请输入年龄',
    },
    tags: {
      label: '标签',
      type: 'tagInput',
      required: false,
      placeholder: '请输入标签',
    },
  };

  const handleFinish = (values: any) => {
    console.log('表单数据:', values);
  };

  return (
    <DynamicForm
      jsonData={jsonData}
      hint="请填写以下信息"
      onFinish={handleFinish}
      layout="vertical"
    >
      <Button type="primary" htmlType="submit">
        提交
      </Button>
    </DynamicForm>
  );
};

export default Example;
```

## API

### DynamicForm Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| hint | 提示信息，显示在表单顶部 | `string` | - |
| jsonData | 动态表单字段数据 | `Record<string, DynamicFormField>` | - |
| ...FormProps | 继承 Ant Design Form 的所有属性 | `FormProps` | - |

### DynamicFormField 类型

```typescript
type DynamicFormField = {
  ____name?: string;        // 字段名称
  multiple?: boolean;       // 是否多选
  dataSource?: string;      // 数据源
  initialValue?: string;    // 初始值
  label: string;           // 标签
  order?: string;          // 顺序
  placeholder?: string;    // 占位符
  required: boolean;       // 是否必填
  type: PluginFieldDataTypeEnum; // 字段类型
  textField?: string;      // 对象显示字段
  valueField?: string;     // 对象值字段
};
```

### 支持的字段类型

| 类型 | 说明 | 渲染组件 |
| --- | --- | --- |
| `string` | 字符串 | Input |
| `number` | 数字 | InputNumber |
| `select` | 下拉选择 | SourceDataSelect |
| `tagInput` | 标签输入 | TagInput |
| `date` | 日期 | SourceDataSelect |
| `dateMonth` | 月份选择 | SourceDataSelect |
| `dateRange` | 日期范围 | SourceDataSelect |
| `monthRange` | 月份范围 | SourceDataSelect |
| `time` | 时间（时:分） | TimePicker |
| `fullTime` | 时间（时:分:秒） | TimePicker |
| `directory` | 目录选择 | Input |
| `fileSelect` | 文件选择 | Input |
| `tree` | 树选择 | SourceDataSelect |

## 组件结构

```
DynamicForm/
├── index.tsx                    # 主组件
├── components/
│   ├── DynamicFormItem/        # 动态表单项组件
│   │   └── index.tsx
│   ├── TimePicker/             # 时间选择器
│   │   └── index.tsx
│   ├── TagInput/               # 标签输入组件
│   │   └── index.tsx
│   ├── SourceDataSelect.tsx    # 数据源选择器
│   ├── FilterSelect.tsx        # 过滤选择器
│   └── index.ts               # 组件导出
└── README.md                   # 文档
```

## 注意事项

1. 必填字段会自动排序到前面
2. 字段名称优先使用 `____name`，如果没有则使用对象的 key
3. 所有组件都支持 placeholder 属性
4. 时间类型组件会根据类型自动设置格式
5. 数据源选择器需要配合后端数据使用
