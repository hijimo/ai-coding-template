/**
 * 调度任务相关类型定义
 */

import { type TaskRunMode } from '@/enums';
import type { PageRequestParams, SearchInfoRecord } from './common';

/**
/**
 * 调度任务信息
 */
export type Job = {
  /** 任务ID */
  id: number;
  /** 机器人ID */
  robotId: string;
  /** 机器人名称 */
  robotName: string | null;

  /** 是否启用 */
  enabled: boolean;
  /** 执行频率类型 */
  type: number;
  /** Cron 表达式字段 */
  cronFields: string;
  /** 任务参数 */
  args: string;
  /** 设备ID */
  deviceId: string;
  /** 设备名称 */
  deviceName: string | null;
  nextExecTime?: string;
  /** 运行账号集合 */
  accountList: Array<{
    id: number;
    account: string;
    shopName: string;
    shopId: null;
    shopType: 2;
  }>;
  triggerType?: TaskRunMode;
  /** 公司ID */
  coId: number;
  /** 创建者ID */
  creator: number;
  /** 创建者名称 */
  creatorName: string | null;
  /** 创建时间 */
  created: string;
  /** 执行次数 */
  execCount: number;
  /**
   * 任务名称
   */
  taskName: string;
};

/**
 * 调度任务列表请求参数
 */
export type JobListParams = {
  search_info: SearchInfoRecord;
  taskName?: string;
  deviceName?: string;
};

/**
 * 调度任务列表响应
 */
export type JobListResponse = {
  /** 任务列表 */
  list: Job[];
  /** 分页信息 */
  page_info: null;
};

export type JobPostData = {
  /** 任务ID，新建时不传 */
  id?: number;
  /** 机器人ID */
  robotId: string;
  /** 任务名称 */
  remark: string;
  /** 是否启用 */
  enabled: boolean;
  /** 执行频率类型 */
  type: number;
  /** Cron 表达式字段 */
  cronFields: string;
  /** 任务参数 */
  args: string;
  /** 设备ID */
  deviceId: string;
  /** 运行账号集合 */
  accountIds: number[];
};
/**
 * 调度任务保存参数
 */
export type JobSaveParams = {
  data: JobPostData;
};

/**
 * 调度任务删除参数
 */
export type JobDeleteParams = {
  data: {
    /** 任务ID */
    id: number;
  };
};

/**
 * 调度任务状态更新参数
 */
export type JobUpdateStatusParams = {
  data: {
    /** 任务ID */
    id: number;
    /** 是否启用 */
    enable: boolean;
  };
};

/**
 * 调度任务立即执行参数
 */
export type JobSendTaskParams = {
  data: {
    /** 任务ID */
    id: number;
  };
};

/**
 * 调度任务表单数据
 */
export type JobFormData = {
  /** 任务ID，编辑时传入 */
  id?: number;
  /** 任务名称 */
  remark: string;
  /** 小时字段 */
  _hours: number;
  /** 分钟字段 */
  _minutes: number;
  /** 周字段 */
  _weekly: number[];
  /** 天字段 */
  _days: number[];
  /** 周期类型 */
  _period: number;
  /** 任务参数 */
  args: string;
  enabled: boolean;
  /** 运行账号集合 */
  accountIds: number[];
  /** 设备ID */
  deviceId: string;
  /** 机器人ID */
  robotId: string;
};

export type JobLogsListParams = PageRequestParams & {
  data: PageRequestParams['data'] & {
    exec_id?: number;
  };
};

/**
 * 调度任务运行日志数据
 */
export type JobRunLogData = {
  /** 日志ID */
  id: number;
  /** 公司ID */
  coId: number;
  /** 账号类型 */
  accountType: number;
  /** 店铺ID */
  shopId: number;
  /** 店铺名称 */
  shopName: string;
  /** 店铺类型 */
  shopType: number;
  /** 输入平台账号 */
  inputPlatformAccount: string;
  /** 输出平台账号 */
  outputPlatformAccount: string;
  /** 状态 */
  status: number;
  /** 备注 */
  remark: string | null;
  /** 开始时间 */
  startTime: string | null;
  /** 结束时间 */
  endTime: string | null;
  /** 重试次数 */
  retryCount: number;
  /** 创建时间 */
  created: string;
};
