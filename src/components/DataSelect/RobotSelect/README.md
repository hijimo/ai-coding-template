# RobotSelect 机器人选择组件

基于 Ant Design Select 组件封装的机器人选择器，支持搜索、状态显示和标签展示功能。

## 功能特性

- 🔍 支持实时搜索机器人
- 📊 显示机器人状态（可用/已禁用）
- 🏷️ 显示机器人标签
- ⚡ 防抖搜索优化性能
- 💾 自动缓存查询结果
- 🎨 完全继承 Ant Design Select 的所有属性

## 基础用法

```tsx
import { RobotSelect } from '@/components/DataSelect';

function App() {
  const [selectedRobot, setSelectedRobot] = useState<string>();

  return (
    <RobotSelect
      value={selectedRobot}
      onChange={setSelectedRobot}
      placeholder="请选择机器人"
      style={{ width: 300 }}
    />
  );
}
```

## 显示状态和标签

```tsx
<RobotSelect
  showStatus={true}
  showTags={true}
  placeholder="请选择机器人"
  style={{ width: 400 }}
/>
```

## 多选模式

```tsx
<RobotSelect
  mode="multiple"
  showStatus={true}
  placeholder="请选择机器人"
  style={{ width: 400 }}
/>
```

## API

### RobotSelectProps

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| showStatus | 是否显示机器人状态 | `boolean` | `true` |
| showTags | 是否显示机器人标签 | `boolean` | `false` |

其他属性继承自 Ant Design 的 `SelectProps`，除了 `options` 属性。

## 数据结构

组件会自动调用 `getMyPluginList` 接口获取机器人列表，返回的数据结构应包含：

```typescript
{
  _id: string;           // 机器人ID
  name: string;          // 机器人英文名
  name_cn: string;       // 机器人中文名
  disabled?: boolean;    // 是否禁用
  tags?: string;         // 标签，逗号分隔
  desc: string;          // 描述
  author: string;        // 作者
  version: string;       // 版本
}
```

## 注意事项

1. 组件需要在 React Query 的 `QueryClientProvider` 包裹下使用
2. 搜索功能有 800ms 的防抖延迟
3. 查询结果会缓存 5 分钟
4. 禁用的机器人会显示为灰色且不可选择
