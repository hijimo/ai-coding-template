import { useMutation } from '@tanstack/react-query';
import { useRequest } from 'ahooks';
import { message } from 'antd';
import { getDeviceLog, getRpaTaskLog, pullDeviceLog, pullRpaTaskLog } from '@/services/task';
import type { ResponseData2 } from '@/types/common';

/**
 * 设备日志请求参数
 */
export type DeviceLogParams = {
  deviceId: string;
  logDate: string;
};

/**
 * 设备日志响应数据
 */
export type DeviceLogResponse = {
  fileUrl: string;
};

/**
 * 任务日志请求参数
 */
export type TaskLogParams = {
  taskId: number;
  taskTraceId: string;
};

/**
 * 任务日志响应数据
 */
export type TaskLogResponse = {
  fileUrl: string;
};

/**
 * 设备日志 Hook
 * 基于 useMutation 和 ahooks 实现设备日志的拉取和轮询获取
 */
export const useDeviceLog = () => {
  const loadingKey = `device-log-loading-${Date.now()}-${Math.random()}`;

  // 拉取设备日志的 mutation
  const pullLogMutation = useMutation({
    mutationFn: async (params: DeviceLogParams) => {
      const response = await pullDeviceLog(params);

      if (response.code !== 0) {
        throw new Error(response.message || '拉取设备日志失败');
      }

      return response;
    },
  });

  // 获取设备日志的 mutation
  const getLogMutation = useMutation({
    mutationFn: async (params: DeviceLogParams) => {
      const response = await getDeviceLog(params);

      if (response.code !== 0) {
        throw new Error(response.message || '获取设备日志失败');
      }

      return response;
    },
  });

  // 请求设备日志的主函数
  const requestDeviceLog = async (
    params: DeviceLogParams,
  ): Promise<ResponseData2<DeviceLogResponse>> => {
    try {
      // 首先调用拉取设备日志接口
      await pullLogMutation.mutateAsync(params);

      // 成功后显示 loading 消息
      message.loading({
        content: '正在为您获取设备日志',
        key: loadingKey,
        duration: 9999,
      });

      // 使用 Promise 包装轮询逻辑
      return new Promise((resolve, reject) => {
        let pollCount = 0;
        const maxPollCount = 20;

        const poll = async () => {
          try {
            pollCount++;

            // 如果超过20次，停止轮询
            if (pollCount > maxPollCount) {
              message.destroy(loadingKey);
              message.warning('获取设备日志超时，请稍后重试');
              reject(new Error('获取设备日志超时'));
              return;
            }

            const response = await getLogMutation.mutateAsync(params);

            // 如果返回了正确的 fileUrl，停止轮询并返回结果
            if (response?.result?.fileUrl) {
              message.destroy(loadingKey);
              message.success('设备日志获取成功');
              resolve(response);
              return;
            }

            // 继续轮询
            setTimeout(poll, 3000);
          } catch (error) {
            message.destroy(loadingKey);
            message.error((error as Error)?.message || '获取设备日志失败');
            reject(error);
          }
        };

        // 开始轮询
        poll();
      });
    } catch (error) {
      // 拉取设备日志失败
      message.destroy(loadingKey);
      message.error((error as Error)?.message || '拉取设备日志失败');
      throw error;
    }
  };

  return {
    requestDeviceLog,
    isLoading: pullLogMutation.isPending,
    error: pullLogMutation.error,
  };
};
/**
 * 任务日志 Hook
 * 基于 useMutation 和 ahooks 实现任务日志的拉取和轮询获取
 */
export const useTaskLog = () => {
  const loadingKey = `task-log-loading-${Date.now()}-${Math.random()}`;

  // 拉取任务日志的 mutation
  const pullLogMutation = useMutation({
    mutationFn: async (params: { taskId: number }) => {
      const response = await pullRpaTaskLog(params);

      if (response.code !== 0) {
        throw new Error(response.message || '拉取任务日志失败');
      }

      return response;
    },
  });

  // 获取任务日志的 mutation
  const getLogMutation = useMutation({
    mutationFn: async (params: { taskTraceId: string }) => {
      const response = await getRpaTaskLog(params);

      if (response.code !== 0) {
        throw new Error(response.message || '获取任务日志失败');
      }

      return response;
    },
  });

  // 请求任务日志的主函数
  const requestTaskLog = async (params: TaskLogParams): Promise<ResponseData2<TaskLogResponse>> => {
    try {
      // 首先调用拉取任务日志接口
      await pullLogMutation.mutateAsync({ taskId: params.taskId });

      // 成功后显示 loading 消息
      message.loading({
        content: '正在为您获取任务日志',
        key: loadingKey,
        duration: 9999,
      });

      // 使用 Promise 包装轮询逻辑
      return new Promise((resolve, reject) => {
        let pollCount = 0;
        const maxPollCount = 20;

        const poll = async () => {
          try {
            pollCount++;

            // 如果超过20次，停止轮询
            if (pollCount > maxPollCount) {
              message.destroy(loadingKey);
              message.warning('获取任务日志超时，请稍后重试');
              reject(new Error('获取任务日志超时'));
              return;
            }

            const response = await getLogMutation.mutateAsync({ taskTraceId: params.taskTraceId });

            // 如果返回了正确的 fileUrl，停止轮询并返回结果
            if (response?.result?.fileUrl) {
              message.destroy(loadingKey);
              message.success('任务日志获取成功');
              resolve(response);
              return;
            }

            // 继续轮询
            setTimeout(poll, 3000);
          } catch (error) {
            message.destroy(loadingKey);
            message.error((error as Error)?.message || '获取任务日志失败');
            reject(error);
          }
        };

        // 开始轮询
        poll();
      });
    } catch (error) {
      // 拉取任务日志失败
      message.destroy(loadingKey);
      message.error((error as Error)?.message || '拉取任务日志失败');
      throw error;
    }
  };

  return {
    requestTaskLog,
    isLoading: pullLogMutation.isPending,
    error: pullLogMutation.error,
  };
};
