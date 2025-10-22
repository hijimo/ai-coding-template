import request from '@/utils/request';
import type { ResponseData2 } from '@/types/common';
import type { TaskListParams, TaskListResponse } from '@/types/task';

/**
 * 任务执行记录相关 API
 */

/**
 * 获取任务【自动化】执行记录列表【支持按调度 | 设备查看】
 * @param params 查询参数
 * @returns 任务执行记录列表
 */
export const getTaskList = (params: TaskListParams): Promise<ResponseData2<TaskListResponse>> => {
  return request.post('/api/task/list', params);
};

/**
 * 触发拉取客户端日志操作【按日期获取】
 * @param params 查询参数
 * @returns 操作结果
 */
export const pullDeviceLog = (params: {
  deviceId: string;
  logDate: string;
}): Promise<ResponseData2<any>> => {
  return request.post('/api/log/pull_device_log', {
    data: params,
  });
};

/**
 * 查询拉取客户端日志结果
 * @param params 查询参数
 * @returns 日志文件URL
 */
export const getDeviceLog = (params: {
  deviceId: string;
  logDate: string;
}): Promise<ResponseData2<{ fileUrl: string }>> => {
  return request.post('/api/log/get_device_log', {
    data: params,
  });
};
/**
 * 触发拉取客户端机器人运行任务日志操作
 * @param params 查询参数
 * @returns 操作结果
 */
export const pullRpaTaskLog = (params: { taskId: number }): Promise<ResponseData2<any>> => {
  return request.post('/api/log/pull_rpa_task_log', {
    data: params,
  });
};
/**
 * 查询拉取客户端机器人运行任务日志结果
 * @param params 查询参数
 * @returns 日志文件URL
 */
export const getRpaTaskLog = (params: {
  taskTraceId: string;
}): Promise<ResponseData2<{ fileUrl: string }>> => {
  return request.post('/api/log/get_rpa_task_log', {
    data: params,
  });
};
