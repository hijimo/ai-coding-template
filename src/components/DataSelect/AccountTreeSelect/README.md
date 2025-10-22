# AccountTreeSelect 组件

账号树选择组件，支持按分组显示账号，并提供获取 account_id 的方法。

## 功能特性

- 🌳 树状结构显示账号分组
- 🔍 支持搜索功能
- 📋 支持多选模式
- 🎯 暴露 `getAccountIdListByIds` 方法获取 account_id 列表
- 💾 内置数据缓存机制

## 基本用法

```tsx
import React, { useRef } from 'react';
import { AccountTreeSelect } from '@/components/Dataselect/AccountTreeSelect';
import type { AccountTreeSelectRef } from '@/components/Dataselect/AccountTreeSelect';

const MyComponent: React.FC = () => {
  const accountTreeSelectRef = useRef<AccountTreeSelectRef>(null);

  const handleGetAccountIds = () => {
    if (accountTreeSelectRef.current) {
      const selectedIds = [1, 2, 3]; // 选中的 ID 列表
      const accountIds = accountTreeSelectRef.current.getAccountIdListByIds(selectedIds);
      console.log('获取到的 account_id 列表:', accountIds);
    }
  };

  return (
    <div>
      <AccountTreeSelect
        ref={accountTreeSelectRef}
        multiple
        placeholder="请选择账号"
        onChange={(value) => {
          console.log('选中的值:', value);
        }}
      />
      
      <button onClick={handleGetAccountIds}>
        获取 account_id 列表
      </button>
    </div>
  );
};
```

## API

### Props

继承 Ant Design TreeSelect 的所有属性，除了 `treeData` 和 `fieldNames`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| valueKey | `keyof AccountDetailData` | `'account_id'` | 用作节点值的字段名 |
| onError | `(error: Error) => void` | - | 错误回调函数 |

### Ref 方法

| 方法名 | 参数 | 返回值 | 说明 |
| --- | --- | --- | --- |
| getAccountIdListByIds | `ids: number[]` | `string[]` | 根据 ID 列表获取对应的 account_id 列表 |

## 注意事项

1. 组件会自动获取账号列表数据，无需手动传入
2. `getAccountIdListByIds` 方法会根据 `valueKey` 属性来匹配账号
3. 返回的 account_id 是字符串类型，符合后端 API 的数据格式
4. 组件内置了 5 秒的数据缓存机制，提升性能

## 类型定义

```typescript
// 组件 Ref 类型
export type AccountTreeSelectRef = {
  getAccountIdListByIds: (ids: number[]) => string[];
};

// 组件 Props 类型
export type AccountTreeSelectProps = Omit<TreeSelectProps, 'treeData' | 'fieldNames'> & {
  loading?: boolean;
  valueKey?: keyof AccountDetailData;
  onError?: (error: Error) => void;
};
```
