# ParamsModal 组件

参数配置弹窗组件，用于显示和编辑动态表单参数。

## 功能特性

- 基于 DynamicForm 组件实现动态表单渲染
- 支持运行和保存两种模式
- 使用 useImperativeHandle 提供命令式 API
- 完整的 TypeScript 类型支持
- 内置表单验证和错误处理

## 使用方式

### 基础用法

```tsx
import { useRef } from 'react';
import { Button } from 'antd';
import ParamsModal from '@/pages/jobs/components/ParamsModal';
import type { ParamsModalRef } from '@/pages/jobs/components/ParamsModal';
import { PluginFieldDataTypeEnum } from '@/enums';

const MyComponent = () => {
  const modalRef = useRef<ParamsModalRef>(null);

  const handleOpenModal = () => {
    modalRef.current?.open({
      jsonData: {
        username: {
          label: '用户名',
          type: PluginFieldDataTypeEnum.String,
          required: true,
          placeholder: '请输入用户名',
        },
        password: {
          label: '密码',
          type: PluginFieldDataTypeEnum.String,
          required: true,
          placeholder: '请输入密码',
        },
      },
      opts: {
        hint: '请填写登录参数',
      },
    });
  };

  return (
    <div>
      <Button onClick={handleOpenModal}>打开参数配置</Button>
      <ParamsModal ref={modalRef} mode="run" />
    </div>
  );
};
```

### 运行模式

```tsx
<ParamsModal ref={modalRef} mode="run" />
```

运行模式下，确认按钮显示为"运行"。

### 保存模式

```tsx
<ParamsModal ref={modalRef} mode="save" />
```

保存模式下，确认按钮显示为"确认"。

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| mode | 模式类型 | `'run' \| 'save'` | - |

### Ref 方法

| 方法名 | 说明 | 参数 |
| --- | --- | --- |
| open | 打开弹窗 | `(params: ParamsModalOpenParams) => void` |

### ParamsModalOpenParams

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| jsonData | 动态表单数据 | `Record<string, DynamicFormField>` | - |
| opts | 选项配置 | `{ hint?: string }` | - |

## 注意事项

1. 组件使用 `forwardRef` 和 `useImperativeHandle` 实现，需要通过 ref 调用 `open` 方法
2. 表单数据基于 `DynamicFormField` 类型，支持多种字段类型
3. 每次打开弹窗时会自动重置表单状态
4. 确认操作会触发表单验证，验证失败时不会关闭弹窗

## 相关组件

- [DynamicForm](../../../components/DynamicForm/README.md) - 动态表单组件
- [DynamicFormItem](../../../components/DynamicForm/components/DynamicFormItem/README.md) - 动态表单项组件
