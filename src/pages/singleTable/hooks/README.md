# 设备日志 Hooks 使用说明

## useDeviceLog

基于 `useMutation` 和 `ahooks` 实现的设备日志获取 Hook，支持自动轮询和状态管理。

### 功能特性

- 🚀 自动拉取设备日志
- 🔄 智能轮询获取结果（每3秒一次）
- ⏰ 自动超时控制（最多20次轮询）
- 💬 友好的用户提示信息
- 🛑 支持手动停止轮询

### 使用方法

```typescript
import { useDeviceLog } from './hooks/useLogs';

const MyComponent = () => {
  const { requestDeviceLog, isLoading, error, stopPolling } = useDeviceLog();

  const handleGetLog = async () => {
    try {
      const result = await requestDeviceLog({
        deviceId: 'device-123',
        logDate: '2024-01-01'
      });
      
      // 获取到日志文件URL
      console.log('日志文件URL:', result.result.fileUrl);
    } catch (error) {
      console.error('获取日志失败:', error);
    }
  };

  const handleStop = () => {
    stopPolling();
  };

  return (
    <div>
      <Button onClick={handleGetLog} loading={isLoading}>
        获取设备日志
      </Button>
      <Button onClick={handleStop}>
        停止获取
      </Button>
    </div>
  );
};
```

### API 说明

#### 参数类型

```typescript
type DeviceLogParams = {
  deviceId: string;  // 设备ID
  logDate: string;   // 日志日期
};
```

#### 返回值

```typescript
{
  requestDeviceLog: (params: DeviceLogParams) => Promise<ResponseData2<DeviceLogResponse>>;  // 请求设备日志，返回结果
  isLoading: boolean;        // 加载状态
  error: Error | null;       // 错误信息
  stopPolling: () => void;   // 停止轮询
}
```

### 工作流程

1. 调用 `requestDeviceLog` 开始获取日志
2. 首先调用 `pullDeviceLog` 接口触发日志拉取
3. 成功后显示 "正在为您获取设备日志" 的 loading 提示
4. 启动轮询，每3秒调用一次 `getDeviceLog` 接口
5. 轮询在以下情况下结束：
   - 获取到有效的 `fileUrl`（成功）
   - 接口报错（失败）
   - 轮询次数超过20次（超时）
6. 结束时自动关闭 loading 提示并显示相应的结果消息

### 注意事项

- 轮询会在页面隐藏时自动暂停
- 出错时不会自动重试，需要手动重新调用
- 建议在组件卸载时调用 `stopPolling` 停止轮询

## useTaskLog

基于 `useMutation` 和 `ahooks` 实现的任务日志获取 Hook，支持自动轮询和状态管理。

### 功能特性

- 🚀 自动拉取任务日志
- 🔄 智能轮询获取结果（每3秒一次）
- ⏰ 自动超时控制（最多20次轮询）
- 💬 友好的用户提示信息
- 🛑 支持手动停止轮询

### 使用方法

```typescript
import { useTaskLog } from './hooks/useLogs';

const MyComponent = () => {
  const { requestTaskLog, isLoading, error, stopPolling } = useTaskLog();

  const handleGetLog = async () => {
    try {
      const result = await requestTaskLog({
        taskId: 'task-123',
        taskTraceId: 'trace-456'
      });
      
      // 获取到日志文件URL
      console.log('任务日志文件URL:', result.result.fileUrl);
    } catch (error) {
      console.error('获取任务日志失败:', error);
    }
  };

  const handleStop = () => {
    stopPolling();
  };

  return (
    <div>
      <Button onClick={handleGetLog} loading={isLoading}>
        获取任务日志
      </Button>
      <Button onClick={handleStop}>
        停止获取
      </Button>
    </div>
  );
};
```

### API 说明

#### 参数类型

```typescript
type TaskLogParams = {
  taskId: string;      // 任务ID（用于拉取日志）
  taskTraceId: string; // 任务追踪ID（用于获取日志结果）
};
```

#### 返回值

```typescript
{
  requestTaskLog: (params: TaskLogParams) => Promise<ResponseData2<TaskLogResponse>>;  // 请求任务日志，返回结果
  isLoading: boolean;        // 加载状态
  error: Error | null;       // 错误信息
  stopPolling: () => void;   // 停止轮询
}
```

### 工作流程

1. 调用 `requestTaskLog` 开始获取任务日志
2. 首先调用 `pullRpaTaskLog` 接口触发日志拉取（使用 `taskId`）
3. 成功后显示 "正在为您获取任务日志" 的 loading 提示
4. 启动轮询，每3秒调用一次 `getRpaTaskLog` 接口（使用 `taskTraceId`）
5. 轮询在以下情况下结束：
   - 获取到有效的 `fileUrl`（成功）
   - 接口报错（失败）
   - 轮询次数超过20次（超时）
6. 结束时自动关闭 loading 提示并显示相应的结果消息

### 注意事项

- 需要同时提供 `taskId` 和 `taskTraceId` 参数
- `taskId` 用于触发日志拉取，`taskTraceId` 用于获取日志结果
- 轮询会在页面隐藏时自动暂停
- 出错时不会自动重试，需要手动重新调用
- 建议在组件卸载时调用 `stopPolling` 停止轮询
