# AccountGroupSelect 组件

账号分组选择器组件，基于 Ant Design Select 封装，支持从服务端获取分组数据并提供添加分组功能。

## 功能特性

- 📋 基于 Ant Design Select 的所有功能
- 🔄 使用 React Query 管理数据获取和缓存
- ➕ 支持在下拉菜单中添加新分组
- 🔄 支持手动刷新数据
- 📱 支持单选和多选模式
- 🎨 完全可定制的样式

## 基础用法

```tsx
import { AccountGroupSelect } from '@/components';

const MyComponent = () => {
  const [value, setValue] = useState<number | undefined>();

  return (
    <AccountGroupSelect
      value={value}
      onChange={setValue}
      placeholder="请选择账号分组"
    />
  );
};
```

## 多选模式

```tsx
import { AccountGroupSelect } from '@/components';

const MyComponent = () => {
  const [value, setValue] = useState<number[]>([]);

  return (
    <AccountGroupSelect
      mode="multiple"
      value={value}
      onChange={setValue}
      placeholder="请选择账号分组（可多选）"
    />
  );
};
```

## 在表单中使用

```tsx
import { Form, Button } from 'antd';
import { AccountGroupSelect } from '@/components';

const MyForm = () => {
  const [form] = Form.useForm();

  return (
    <Form form={form} layout="vertical">
      <Form.Item
        label="账号分组"
        name="group"
        rules={[{ required: true, message: '请选择账号分组' }]}
      >
        <AccountGroupSelect placeholder="请选择账号分组" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" onClick={() => form.submit()}>
          提交
        </Button>
      </Form.Item>
    </Form>
  );
};
```

## 使用 ref 控制

```tsx
import { useRef } from 'react';
import { Button } from 'antd';
import { AccountGroupSelect } from '@/components';
import type { AccountGroupSelectRef } from '@/components/DataSelect/AccountGroupSelect';

const MyComponent = () => {
  const selectRef = useRef<AccountGroupSelectRef>(null);

  const handleRefresh = () => {
    selectRef.current?.refresh();
  };

  return (
    <>
      <AccountGroupSelect ref={selectRef} />
      <Button onClick={handleRefresh}>手动刷新</Button>
    </>
  );
};
```

## 自定义配置

```tsx
import { AccountGroupSelect } from '@/components';

const MyComponent = () => {
  return (
    <AccountGroupSelect
      showAddButton={false} // 隐藏添加按钮
      addButtonText="新建分组" // 自定义按钮文本
      placeholder="请选择账号分组"
      onRefresh={() => console.log('数据已刷新')}
    />
  );
};
```

## API

### AccountGroupSelectProps

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| showAddButton | 是否显示添加分组按钮 | `boolean` | `true` |
| addButtonText | 添加分组按钮文本 | `string` | `'添加分组'` |
| onRefresh | 分组数据刷新回调 | `() => void` | - |
| ... | 继承 Ant Design Select 的所有属性 | `SelectProps` | - |

### AccountGroupSelectRef

| 方法 | 说明 | 类型 |
| --- | --- | --- |
| refresh | 刷新分组数据 | `() => void` |

## 数据源

组件使用 `services/account.ts` 中的 `getAccountGroupList` 方法获取数据，返回的数据结构：

```typescript
interface AccountGroupData {
  id: number;
  name: string;
  account_count: number;
  created_at: string;
  updated_at: string;
}
```

Select 的 options 会自动转换为：

- `label`: `name` 字段
- `value`: `id` 字段

## 注意事项

1. 组件依赖 `@tanstack/react-query` 进行数据管理
2. 需要确保应用已配置 React Query Provider
3. 添加分组功能依赖 `AccountGroupDrawer` 组件
4. 数据缓存时间为 5 秒钟，可通过 `staleTime` 配置
