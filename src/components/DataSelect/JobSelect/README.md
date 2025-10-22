# JobSelect 任务选择组件

基于 Ant Design Select 组件封装的任务选择器，支持搜索、状态显示和设备过滤功能。

## 功能特性

- 🔍 支持任务名称和机器人名称搜索
- 📊 显示任务启用/禁用状态
- 🎯 支持按设备ID过滤任务
- 🚀 内置防抖搜索，提升性能
- 💾 使用 React Query 缓存数据
- 📱 响应式设计，适配不同屏幕

## 基础用法

```tsx
import { JobSelect } from '@/components/DataSelect';

// 基础使用
<JobSelect 
  placeholder="请选择任务"
  onChange={(value) => console.log('选中任务ID:', value)}
/>

// 显示状态
<JobSelect 
  showStatus={true}
  placeholder="请选择任务"
/>

// 按设备过滤
<JobSelect 
  deviceId="device-001"
  showStatus={true}
  placeholder="请选择设备任务"
/>

// 多选模式
<JobSelect 
  mode="multiple"
  showStatus={true}
  placeholder="请选择多个任务"
/>
```

## API

### JobSelectProps

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| showStatus | 是否显示任务状态 | `boolean` | `true` |
| deviceId | 设备ID过滤 | `string` | - |
| ...其他 | 继承 Ant Design Select 的所有属性 | `SelectProps` | - |

## 数据格式

组件会自动获取任务列表数据，每个选项包含以下信息：

- `value`: 任务ID
- `label`: 任务显示内容（包含任务名称、机器人名称、状态等）
- `job`: 完整的任务对象数据

## 注意事项

1. 组件需要在 React Query 的 QueryClientProvider 包裹下使用
2. 搜索功能有 800ms 的防抖延迟
3. 数据缓存时间为 5 分钟
4. 启用的任务会排在禁用任务前面
