import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { deleteJob, getJobList, saveJob, sendJobTask, updateJobStatus } from '@/services/job';
import type { ResponseData2, ResponsePaginationData } from '@/types/common';
import type {
  JobDeleteParams,
  JobListParams,
  JobListResponse,
  JobSaveParams,
  JobSendTaskParams,
  JobUpdateStatusParams,
} from '@/types/job';

/**
 * 调度任务相关 Hooks
 */

// 查询键常量
export const JOB_QUERY_KEYS = {
  all: ['jobs'] as const,
  lists: () => [...JOB_QUERY_KEYS.all, 'list'] as const,
  list: (params: JobListParams) => [...JOB_QUERY_KEYS.lists(), params] as const,
} as const;

/**
 * 获取调度任务列表
 * @param params 查询参数
 * @param options 查询选项
 */
export const useJobList = (
  params: JobListParams,
  options?: {
    enabled?: boolean;
    refetchInterval?: number;
  },
) => {
  return useQuery({
    queryKey: JOB_QUERY_KEYS.list(params),
    queryFn: () => getJobList(params),
    enabled: options?.enabled,
    refetchInterval: options?.refetchInterval,
    select: (data: ResponsePaginationData<JobListResponse>) => data.result,
  });
};

/**
 * 保存调度任务
 */
export const useJobSave = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: JobSaveParams) => saveJob(params),
    onSuccess: (data: ResponseData2<null>) => {
      if (data.code === 0) {
        message.success('提交成功');
        // 刷新任务列表缓存
        queryClient.invalidateQueries({
          queryKey: JOB_QUERY_KEYS.lists(),
        });
      } else {
        message.error(data.message || '保存失败');
      }
    },
    onError: (error: Error) => {
      message.error(`保存失败: ${error.message}`);
    },
  });
};

/**
 * 删除调度任务
 */
export const useJobDelete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: JobDeleteParams) => deleteJob(params),
    onSuccess: (data: ResponseData2<null>) => {
      if (data.code === 0) {
        message.success('删除成功');
        // 刷新任务列表缓存
        queryClient.invalidateQueries({
          queryKey: JOB_QUERY_KEYS.lists(),
        });
      } else {
        message.error(data.message || '删除失败');
      }
    },
    onError: (error: Error) => {
      message.error(`删除失败: ${error.message}`);
    },
  });
};

/**
 * 更新调度任务状态
 */
export const useJobUpdateStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: JobUpdateStatusParams) => updateJobStatus(params),
    onSuccess: (data: ResponseData2<null>) => {
      if (data.code === 0) {
        message.success('状态更新成功');
        // 刷新任务列表缓存
        queryClient.invalidateQueries({
          queryKey: JOB_QUERY_KEYS.lists(),
        });
      } else {
        message.error(data.message || '状态更新失败');
      }
    },
    onError: (error: Error) => {
      message.error(`状态更新失败: ${error.message}`);
    },
  });
};

/**
 * 立即执行调度任务
 */
export const useJobSendTask = () => {
  return useMutation({
    mutationFn: (params: JobSendTaskParams) => sendJobTask(params),
    onSuccess: (data: ResponseData2<null>) => {
      if (data.code === 0) {
        message.success('命令发送成功');
      } else {
        message.error(data.message || '命令发送失败');
      }
    },
    onError: (error: Error) => {
      message.error(`命令发送失败: ${error.message}`);
    },
  });
};

/**
 * 批量操作 Hook - 删除多个任务
 */
export const useJobBatchDelete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (ids: number[]) => {
      const promises = ids.map((id) => deleteJob({ data: { id } }));
      return Promise.all(promises);
    },
    onSuccess: (results: ResponseData2<null>[]) => {
      const successCount = results.filter((result) => result.code === 0).length;
      const failCount = results.length - successCount;

      if (failCount === 0) {
        message.success(`成功删除 ${successCount} 个任务`);
      } else {
        message.warning(`成功删除 ${successCount} 个任务，失败 ${failCount} 个`);
      }

      // 刷新任务列表缓存
      queryClient.invalidateQueries({
        queryKey: JOB_QUERY_KEYS.lists(),
      });
    },
    onError: (error: Error) => {
      message.error(`批量删除失败: ${error.message}`);
    },
  });
};

/**
 * 批量操作 Hook - 更新多个任务状态
 */
export const useJobBatchUpdateStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { ids: number[]; enable: boolean }) => {
      const { ids, enable } = params;
      const promises = ids.map((id) => updateJobStatus({ data: { id, enable } }));
      return Promise.all(promises);
    },
    onSuccess: (results: ResponseData2<null>[], variables) => {
      const successCount = results.filter((result) => result.code === 0).length;
      const failCount = results.length - successCount;
      const action = variables.enable ? '启用' : '禁用';

      if (failCount === 0) {
        message.success(`成功${action} ${successCount} 个任务`);
      } else {
        message.warning(`成功${action} ${successCount} 个任务，失败 ${failCount} 个`);
      }

      // 刷新任务列表缓存
      queryClient.invalidateQueries({
        queryKey: JOB_QUERY_KEYS.lists(),
      });
    },
    onError: (error: Error) => {
      message.error(`批量操作失败: ${error.message}`);
    },
  });
};
