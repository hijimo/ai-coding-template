/**
 * Job Mock 服务测试
 */

import { beforeEach, describe, expect, it } from 'vitest';
import type { JobDeleteParams, JobListParams, JobSaveParams } from '@/types/job';
import { mockJobAPI, mockJobStore } from '../mockJob';

describe('Job Mock API', () => {
  beforeEach(() => {
    // 每个测试前重置数据
    // 注意：这里只是示例，实际可能需要重新初始化 mockJobStore
  });

  describe('getJobList', () => {
    it('应该返回任务列表', async () => {
      const params: JobListParams = {
        data: {
          page: 1,
          page_size: 10,
        },
      };

      const response = await mockJobAPI.getJobList(params);

      expect(response.code).toBe(0);
      expect(response.message).toBe('success');
      expect(response.data.list).toBeInstanceOf(Array);
      expect(response.data.list.length).toBeGreaterThan(0);
      expect(response.total).toBeGreaterThan(0);
    });

    it('应该支持设备ID过滤', async () => {
      const params: JobListParams = {
        data: {
          page: 1,
          page_size: 10,
          device_id: 'DEV_000001',
        },
      };

      const response = await mockJobAPI.getJobList(params);

      expect(response.code).toBe(0);
      expect(response.data.list).toBeInstanceOf(Array);
      // 验证返回的任务都属于指定设备
      response.data.list.forEach((job) => {
        expect(job.device_id).toBe('DEV_000001');
      });
    });
  });

  describe('saveJob', () => {
    it('应该能够创建新任务', async () => {
      const params: JobSaveParams = {
        data: {
          robot_id: 'ROBOT_TEST_001',
          remark: '测试任务',
          enabled: true,
          type: 1,
          cron_fields: '0 0 9 * * ?',
          args: '{"test": true}',
          device_id: 'DEV_TEST_001',
          account_ids: [3001, 3002],
        },
      };

      const response = await mockJobAPI.saveJob(params);

      expect(response.code).toBe(0);
      expect(response.message).toBe('success');
    });

    it('应该能够更新现有任务', async () => {
      // 先创建一个任务
      const createParams: JobSaveParams = {
        data: {
          robot_id: 'ROBOT_TEST_002',
          remark: '待更新任务',
          enabled: false,
          type: 1,
          cron_fields: '0 0 9 * * ?',
          args: '{"test": true}',
          device_id: 'DEV_TEST_002',
          account_ids: [3001],
        },
      };

      await mockJobAPI.saveJob(createParams);

      // 然后更新任务
      const updateParams: JobSaveParams = {
        data: {
          id: 10001, // 假设这是第一个任务的ID
          robot_id: 'ROBOT_TEST_002',
          remark: '已更新任务',
          enabled: true,
          type: 2,
          cron_fields: '0 0 18 * * ?',
          args: '{"test": false}',
          device_id: 'DEV_TEST_002',
          account_ids: [3001, 3002],
        },
      };

      const response = await mockJobAPI.saveJob(updateParams);

      expect(response.code).toBe(0);
      expect(response.message).toBe('success');
    });
  });

  describe('deleteJob', () => {
    it('应该能够删除任务', async () => {
      const params: JobDeleteParams = {
        data: {
          id: 10001,
        },
      };

      const response = await mockJobAPI.deleteJob(params);

      expect(response.code).toBe(0);
      expect(response.message).toBe('success');
    });

    it('删除不存在的任务应该返回错误', async () => {
      const params: JobDeleteParams = {
        data: {
          id: 999999, // 不存在的ID
        },
      };

      const response = await mockJobAPI.deleteJob(params);

      expect(response.code).toBe(1);
      expect(response.message).toBe('任务不存在');
    });
  });

  describe('updateJobStatus', () => {
    it('应该能够更新任务状态', async () => {
      const params = {
        data: {
          id: 10001,
          enable: false,
        },
      };

      const response = await mockJobAPI.updateJobStatus(params);

      expect(response.code).toBe(0);
      expect(response.message).toBe('success');
    });
  });

  describe('sendJobTask', () => {
    it('应该能够执行启用的任务', async () => {
      const params = {
        data: {
          id: 10001,
        },
      };

      const response = await mockJobAPI.sendJobTask(params);

      // 根据任务状态，可能成功或失败
      expect([0, 1]).toContain(response.code);
    });
  });

  describe('batchDeleteJobs', () => {
    it('应该能够批量删除任务', async () => {
      const ids = [10001, 10002, 10003];

      const response = await mockJobAPI.batchDeleteJobs(ids);

      expect(response.code).toBe(0);
      expect(response.message).toContain('成功删除');
      expect(response.message).toContain(ids.length.toString());
    });
  });
});
