import request from '@/utils/request';
import type {
  ResponseData2,
  ResponsePaginationData,
  ResponsePaginationData2,
} from '@/types/common';
import type {
  JobDeleteParams,
  JobListParams,
  JobListResponse,
  JobRunLogData,
  JobSaveParams,
  JobSendTaskParams,
  JobUpdateStatusParams,
  PageRequestParams,
} from '@/types';

/**
 * 调度任务相关 API
 */

/**
 * 获取调度【自动化】任务列表【支持按设备查看】
 * @param params 查询参数
 * @returns 任务列表
 */
export const getJobList = (
  params: JobListParams,
): Promise<ResponsePaginationData<JobListResponse>> => {
  return request.post('/api/job/list', { data: params });
};

/**
 * 保存调度【自动化】任务
 * @param params 任务数据
 * @returns 保存结果
 */
export const saveJob = (params: JobSaveParams): Promise<ResponseData2<null>> => {
  return request.post('/api/job/save', params);
};

/**
 * 删除调度【自动化】任务
 * @param params 删除参数
 * @returns 删除结果
 */
export const deleteJob = (params: JobDeleteParams): Promise<ResponseData2<null>> => {
  return request.post('/api/job/delete', params);
};

/**
 * 更新调度【自动化】任务启用状态
 * @param params 状态更新参数
 * @returns 更新结果
 */
export const updateJobStatus = (params: JobUpdateStatusParams): Promise<ResponseData2<null>> => {
  return request.post('/api/job/update_status', params);
};

/**
 * 立即执行调度【自动化】任务
 * @param params 执行参数
 * @returns 执行结果
 */
export const sendJobTask = (params: JobSendTaskParams): Promise<ResponseData2<null>> => {
  return request.post('/api/job/send_task', params);
};

/**
 * 立即执行调度【自动化】任务
 * @param params 执行参数
 * @returns 执行结果
 */
export const getJobRunLogs = (
  params: PageRequestParams,
): Promise<ResponsePaginationData2<JobRunLogData[]>> => {
  return request.post('/api/log/exec_account_list', params);
};
