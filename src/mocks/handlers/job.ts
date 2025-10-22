/**
 * Job 任务相关 MSW Mock 处理器
 */

import { http, HttpResponse } from 'msw';
import type {
  JobDeleteParams,
  JobListParams,
  JobSaveParams,
  JobSendTaskParams,
  JobUpdateStatusParams,
} from '@/types/job';
import { mockJobAPI } from './mockJob';

/**
 * Job API Mock 处理器
 */
export const jobHandlers = [
  // 获取任务列表
  http.post('/api/job/list', async ({ request }) => {
    try {
      const body = (await request.json()) as JobListParams;

      const response = await mockJobAPI.getJobList(body);
      return HttpResponse.json(response);
    } catch (error) {
      console.error('Mock API Error:', error);
      return HttpResponse.json(
        {
          code: 1,
          message: '服务器错误',
          data: null,
        },
        { status: 500 },
      );
    }
  }),

  // 保存任务（新建/更新）
  http.post('/api/job/save', async ({ request }) => {
    try {
      const body = (await request.json()) as JobSaveParams;

      const response = await mockJobAPI.saveJob(body);
      return HttpResponse.json(response);
    } catch (error) {
      console.error('Mock API Error:', error);
      return HttpResponse.json(
        {
          code: 1,
          message: '保存失败',
          data: null,
        },
        { status: 500 },
      );
    }
  }),

  // 删除任务
  http.post('/api/job/delete', async ({ request }) => {
    try {
      const body = (await request.json()) as JobDeleteParams;

      const response = await mockJobAPI.deleteJob(body);
      return HttpResponse.json(response);
    } catch (error) {
      console.error('Mock API Error:', error);
      return HttpResponse.json(
        {
          code: 1,
          message: '删除失败',
          data: null,
        },
        { status: 500 },
      );
    }
  }),

  // 更新任务状态
  http.post('/api/job/update_status', async ({ request }) => {
    try {
      const body = (await request.json()) as JobUpdateStatusParams;

      const response = await mockJobAPI.updateJobStatus(body);
      return HttpResponse.json(response);
    } catch (error) {
      console.error('Mock API Error:', error);
      return HttpResponse.json(
        {
          code: 1,
          message: '状态更新失败',
          data: null,
        },
        { status: 500 },
      );
    }
  }),

  // 立即执行任务
  http.post('/api/job/send_task', async ({ request }) => {
    try {
      const body = (await request.json()) as JobSendTaskParams;

      const response = await mockJobAPI.sendJobTask(body);
      return HttpResponse.json(response);
    } catch (error) {
      console.error('Mock API Error:', error);
      return HttpResponse.json(
        {
          code: 1,
          message: '任务执行失败',
          data: null,
        },
        { status: 500 },
      );
    }
  }),

  // 批量删除任务（扩展接口）
  http.post('/api/job/batch_delete', async ({ request }) => {
    try {
      const body = (await request.json()) as { ids: number[] };

      const response = await mockJobAPI.batchDeleteJobs(body.ids);
      return HttpResponse.json(response);
    } catch (error) {
      console.error('Mock API Error:', error);
      return HttpResponse.json(
        {
          code: 1,
          message: '批量删除失败',
          data: null,
        },
        { status: 500 },
      );
    }
  }),
];
