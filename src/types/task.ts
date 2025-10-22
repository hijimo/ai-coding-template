import type { JobExecStatus, TaskRunMode, TaskSendStatus } from '@/enums';

/**
 * 任务执行记录相关类型定义
 */

/**
 * 任务执行记录信息
 */
export type Task = {
  /** 公司ID */
  coId: number;
  /** 设备ID */
  deviceId: string;
  id: number;
  /**
   * 执行id
   */
  execId: number;
  /** 机器人ID */
  robotId: string;
  /** 机器人名称 */
  robotName: string;
  /** 调度任务ID */
  jobId: number;
  /** 任务执行参数 */
  args: string;
  /** 发送状态 */
  sendStatus: TaskSendStatus;
  /** 重试次数 */
  retryCount: number;
  /** 描述 */
  remark: string;
  /** 创建时间 */
  created: string;
  /** 创建者ID */
  creator: number;
  /** 创建者名称 */
  creatorName: string;
  /** 任务状态 */
  status: JobExecStatus;
  traceId: string;
  triggerType: TaskRunMode | 0;
  execStartTime?: string;
};

/**
 * 任务执行记录列表请求参数
 */
export type TaskListParams = {
  data: {
    search_info: {
      page_info: {
        page: number;
        page_size: number;
      };
    };
    /** 设备ID */
    device_id?: string;
    /** 调度任务ID */
    job_id?: number | null;
  };
};

/**
 * 任务执行记录列表响应
 */
export type TaskListResponse = {
  /** 任务执行记录列表 */
  list: Task[];
  /** 分页信息 */
  page_info: null;
};
