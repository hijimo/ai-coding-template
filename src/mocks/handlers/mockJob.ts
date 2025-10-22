// @ts-nocheck

/**
 * Job 任务 Mock 服务
 * 提供完整的任务管理 API Mock 实现
 */

import { generateMockJobList, mockJobListAPI } from '@/pages/jobs/mock';
import type { ResponseData2, ResponsePaginationData } from '@/types/common';
import type {
  Job,
  JobDeleteParams,
  JobListParams,
  JobListResponse,
  JobSaveParams,
  JobSendTaskParams,
  JobUpdateStatusParams,
} from '@/types';

/**
 * 模拟数据存储
 */
class MockJobStore {
  private jobs: Job[] = [];

  private nextId = 10001;

  constructor() {
    // 初始化一些默认数据
    this.jobs = generateMockJobList(1, 50, 856);
    this.nextId = Math.max(...this.jobs.map((job) => job.id)) + 1;
  }

  /**
   * 获取任务列表
   */
  getJobList(params: JobListParams): ResponsePaginationData<JobListResponse> {
    // 使用实际的 mock 数据而不是存储的数据
    return mockJobListAPI(params);
  }

  /**
   * 保存任务（新建或更新）
   */
  saveJob(params: JobSaveParams): ResponseData2<null> {
    const { data } = params;

    try {
      if (data.id) {
        // 更新现有任务
        const index = this.jobs.findIndex((item) => item.id === data.id);
        if (index === -1) {
          return {
            code: 1,
            message: '任务不存在',
            result: null,
          };
        }

        // 更新任务信息
        const existingJob = this.jobs[index];
        this.jobs[index] = {
          ...existingJob,
          robotId: data.robot_id,
          taskName: data.remark,
          enabled: data.enabled,
          type: data.type,
          cronFields: data.cron_fields,
          args: data.args,
          deviceId: data.device_id,
          accountList: data.account_ids.map((id) => ({
            id,
            account: `账号_${id}`,
            shopName: `店铺_${id}`,
            shopId: null,
            shopType: 2,
          })),
        };
      } else {
        // 新建任务
        const newId = this.nextId;
        this.nextId += 1;

        const newJob: Job = {
          id: newId,
          coId: 1001, // 默认公司ID
          robotId: data.robot_id,
          robotName: `机器人_${data.robot_id}`,
          taskName: data.remark,
          enabled: data.enabled,
          type: data.type,
          cronFields: data.cron_fields,
          args: data.args,
          creator: 2001, // 默认创建者ID
          creatorName: '系统管理员',
          created: new Date().toISOString(),
          deviceId: data.device_id,
          deviceName: `设备_${data.device_id}`,
          execCount: 0,
          accountList: data.account_ids.map((id) => ({
            id,
            account: `账号_${id}`,
            shopName: `店铺_${id}`,
            shopId: null,
            shopType: 2,
          })),
        };

        this.jobs.unshift(newJob);
      }

      return {
        code: 0,
        message: 'success',
        result: null,
      };
    } catch (error) {
      return {
        code: 1,
        message: '保存失败',
        result: null,
      };
    }
  }

  /**
   * 删除任务
   */
  deleteJob(params: JobDeleteParams): ResponseData2<null> {
    const { data } = params;

    try {
      const index = this.jobs.findIndex((item) => item.id === data.id);
      if (index === -1) {
        return {
          code: 1,
          message: '任务不存在',
          result: null,
        };
      }

      this.jobs.splice(index, 1);

      return {
        code: 0,
        message: 'success',
        result: null,
      };
    } catch (error) {
      return {
        code: 1,
        message: '删除失败',
        result: null,
      };
    }
  }

  /**
   * 更新任务状态
   */
  updateJobStatus(params: JobUpdateStatusParams): ResponseData2<null> {
    const { data } = params;

    try {
      const targetJob = this.jobs.find((item) => item.id === data.id);
      if (!targetJob) {
        return {
          code: 1,
          message: '任务不存在',
          result: null,
        };
      }

      targetJob.enabled = data.enable;

      return {
        code: 0,
        message: 'success',
        result: null,
      };
    } catch (error) {
      return {
        code: 1,
        message: '状态更新失败',
        result: null,
      };
    }
  }

  /**
   * 立即执行任务
   */
  sendJobTask(params: JobSendTaskParams): ResponseData2<null> {
    const { data } = params;

    try {
      const targetJob = this.jobs.find((item) => item.id === data.id);
      if (!targetJob) {
        return {
          code: 1,
          message: '任务不存在',
          result: null,
        };
      }

      if (!targetJob.enabled) {
        return {
          code: 1,
          message: '任务未启用，无法执行',
          result: null,
        };
      }

      // 增加执行次数
      targetJob.execCount += 1;

      return {
        code: 0,
        message: '任务已提交执行',
        result: null,
      };
    } catch (error) {
      return {
        code: 1,
        message: '任务执行失败',
        result: null,
      };
    }
  }

  /**
   * 批量删除任务
   */
  batchDeleteJobs(ids: number[]): ResponseData2<null> {
    try {
      this.jobs = this.jobs.filter((item) => !ids.includes(item.id));

      return {
        code: 0,
        message: `成功删除 ${ids.length} 个任务`,
        result: null,
      };
    } catch (error) {
      return {
        code: 1,
        message: '批量删除失败',
        result: null,
      };
    }
  }
}

// 创建全局 mock 存储实例
const mockJobStore = new MockJobStore();

/**
 * 模拟延迟响应
 */
const withDelay = <T>(response: T, delay = 300): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(response), delay);
  });
};

/**
 * Mock API 函数
 */
export const mockJobAPI = {
  /**
   * 获取任务列表
   */
  getJobList: (params: JobListParams): Promise<ResponsePaginationData<JobListResponse>> => {
    return withDelay(mockJobStore.getJobList(params));
  },

  /**
   * 保存任务
   */
  saveJob: (params: JobSaveParams): Promise<ResponseData2<null>> => {
    return withDelay(mockJobStore.saveJob(params));
  },

  /**
   * 删除任务
   */
  deleteJob: (params: JobDeleteParams): Promise<ResponseData2<null>> => {
    return withDelay(mockJobStore.deleteJob(params));
  },

  /**
   * 更新任务状态
   */
  updateJobStatus: (params: JobUpdateStatusParams): Promise<ResponseData2<null>> => {
    return withDelay(mockJobStore.updateJobStatus(params));
  },

  /**
   * 立即执行任务
   */
  sendJobTask: (params: JobSendTaskParams): Promise<ResponseData2<null>> => {
    return withDelay(mockJobStore.sendJobTask(params));
  },

  /**
   * 批量删除任务
   */
  batchDeleteJobs: (ids: number[]): Promise<ResponseData2<null>> => {
    return withDelay(mockJobStore.batchDeleteJobs(ids));
  },
};

/**
 * 导出 mock 存储实例（用于测试）
 */
export { mockJobStore };
