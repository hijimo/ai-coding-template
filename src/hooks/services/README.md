# 调度任务 Hooks 使用指南

## 概述

本文件提供了基于 `@tanstack/react-query` 封装的调度任务相关 Hooks，用于简化 API 调用和状态管理。

## 功能特性

- ✅ 自动缓存管理
- ✅ 乐观更新
- ✅ 错误处理
- ✅ 加载状态
- ✅ 批量操作支持
- ✅ 自动重新获取

## Hooks 列表

### 查询 Hooks

#### `useJobList`

获取调度任务列表

```typescript
import { useJobList } from '@/hooks/services/job';

const JobListComponent = () => {
  const { data, isLoading, error, refetch } = useJobList({
    data: {
      search_info: {
        page_info: {
          page: 1,
          page_size: 10,
        },
      },
      device_id: 'device123', // 可选：按设备筛选
    },
  });

  if (isLoading) return <div>加载中...</div>;
  if (error) return <div>加载失败</div>;

  return (
    <div>
      {data?.data.list.map((job) => (
        <div key={job.robot_id}>{job.remark}</div>
      ))}
    </div>
  );
};
```

### 变更 Hooks

#### `useJobSave`

保存调度任务（新建或更新）

```typescript
import { useJobSave } from '@/hooks/services/job';

const JobFormComponent = () => {
  const { mutate: saveJob, isPending } = useJobSave();

  const handleSave = () => {
    saveJob({
      data: {
        robot_id: 'robot123',
        remark: '测试任务',
        enabled: true,
        type: 1,
        cron_fields: '0 0 * * *',
        args: '{}',
        device_id: 'device123',
        account_ids: [1, 2, 3],
      },
    });
  };

  return (
    <button onClick={handleSave} disabled={isPending}>
      {isPending ? '保存中...' : '保存'}
    </button>
  );
};
```

#### `useJobDelete`

删除调度任务

```typescript
import { useJobDelete } from '@/hooks/services/job';

const JobItemComponent = ({ jobId }: { jobId: number }) => {
  const { mutate: deleteJob, isPending } = useJobDelete();

  const handleDelete = () => {
    deleteJob({
      data: { id: jobId },
    });
  };

  return (
    <button onClick={handleDelete} disabled={isPending}>
      {isPending ? '删除中...' : '删除'}
    </button>
  );
};
```

#### `useJobUpdateStatus`

更新任务启用状态

```typescript
import { useJobUpdateStatus } from '@/hooks/services/job';

const JobStatusToggle = ({ jobId, currentStatus }: { jobId: number; currentStatus: boolean }) => {
  const { mutate: updateStatus, isPending } = useJobUpdateStatus();

  const handleToggle = () => {
    updateStatus({
      data: {
        id: jobId,
        enable: !currentStatus,
      },
    });
  };

  return (
    <button onClick={handleToggle} disabled={isPending}>
      {isPending ? '更新中...' : currentStatus ? '禁用' : '启用'}
    </button>
  );
};
```

#### `useJobSendTask`

立即执行任务

```typescript
import { useJobSendTask } from '@/hooks/services/job';

const JobExecuteButton = ({ jobId }: { jobId: number }) => {
  const { mutate: executeJob, isPending } = useJobSendTask();

  const handleExecute = () => {
    executeJob({
      data: { id: jobId },
    });
  };

  return (
    <button onClick={handleExecute} disabled={isPending}>
      {isPending ? '执行中...' : '立即执行'}
    </button>
  );
};
```

### 批量操作 Hooks

#### `useJobBatchDelete`

批量删除任务

```typescript
import { useJobBatchDelete } from '@/hooks/services/job';

const JobBatchActions = ({ selectedIds }: { selectedIds: number[] }) => {
  const { mutate: batchDelete, isPending } = useJobBatchDelete();

  const handleBatchDelete = () => {
    if (selectedIds.length === 0) return;
    batchDelete(selectedIds);
  };

  return (
    <button 
      onClick={handleBatchDelete} 
      disabled={isPending || selectedIds.length === 0}
    >
      {isPending ? '删除中...' : `批量删除 (${selectedIds.length})`}
    </button>
  );
};
```

#### `useJobBatchUpdateStatus`

批量更新任务状态

```typescript
import { useJobBatchUpdateStatus } from '@/hooks/services/job';

const JobBatchStatusUpdate = ({ selectedIds }: { selectedIds: number[] }) => {
  const { mutate: batchUpdateStatus, isPending } = useJobBatchUpdateStatus();

  const handleBatchEnable = () => {
    batchUpdateStatus({ ids: selectedIds, enable: true });
  };

  const handleBatchDisable = () => {
    batchUpdateStatus({ ids: selectedIds, enable: false });
  };

  return (
    <div>
      <button onClick={handleBatchEnable} disabled={isPending}>
        批量启用
      </button>
      <button onClick={handleBatchDisable} disabled={isPending}>
        批量禁用
      </button>
    </div>
  );
};
```

## 高级用法

### 条件查询

```typescript
const { data } = useJobList(
  params,
  {
    enabled: !!deviceId, // 只有当 deviceId 存在时才执行查询
    refetchInterval: 30000, // 每30秒自动刷新
  }
);
```

### 手动刷新缓存

```typescript
import { useQueryClient } from '@tanstack/react-query';
import { JOB_QUERY_KEYS } from '@/hooks/services/job';

const RefreshButton = () => {
  const queryClient = useQueryClient();

  const handleRefresh = () => {
    // 刷新所有任务列表查询
    queryClient.invalidateQueries({
      queryKey: JOB_QUERY_KEYS.lists(),
    });
  };

  return <button onClick={handleRefresh}>刷新</button>;
};
```

### 错误处理

```typescript
const { data, error } = useJobList(params);

if (error) {
  console.error('获取任务列表失败:', error);
  // 自定义错误处理逻辑
}
```

## 注意事项

1. **缓存管理**: 所有变更操作（增删改）会自动刷新相关的查询缓存
2. **错误提示**: 内置了 Ant Design 的 message 组件进行错误提示
3. **类型安全**: 所有 Hooks 都提供完整的 TypeScript 类型支持
4. **性能优化**: 使用了查询键（Query Keys）进行精确的缓存控制

## 查询键结构

```typescript
export const JOB_QUERY_KEYS = {
  all: ['jobs'] as const,
  lists: () => [...JOB_QUERY_KEYS.all, 'list'] as const,
  list: (params: JobListParams) => [...JOB_QUERY_KEYS.lists(), params] as const,
} as const;
```

这种结构化的查询键设计便于进行精确的缓存管理和失效控制。
