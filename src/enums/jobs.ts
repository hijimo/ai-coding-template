import type { EnumDesc } from '@/types';

export enum TaskRunMode {
  Unknow = 0,
  /** 手动触发 */
  Manual = 1,

  /** 系统定时触发 */
  Scheduled = 2,
}

export const TaskRunModeDesc = {
  [TaskRunMode.Unknow]: { text: '', label: '', value: TaskRunMode.Unknow },
  [TaskRunMode.Manual]: { text: '手动执行', label: '手动执行', value: TaskRunMode.Manual },
  [TaskRunMode.Scheduled]: {
    text: '系统定时执行',
    label: '系统定时执行',
    value: TaskRunMode.Scheduled,
  },
};
export const TaskRunModeDesc2 = {
  // [TaskRunMode.Unknow]: { text: '', label: '', value: TaskRunMode.Unknow },
  [TaskRunMode.Manual]: { text: '手动执行', label: '手动执行', value: TaskRunMode.Manual },
  [TaskRunMode.Scheduled]: {
    text: '系统定时执行',
    label: '系统定时执行',
    value: TaskRunMode.Scheduled,
  },
};

export enum TaskSendStatus {
  /** 待发送 */
  Pending = 1,

  /** 发送成功 */
  Success = 2,

  /** 发送失败，设备离线 */
  DeviceOffline = 3,
  /** 账号异常 */
  AccountDiff = 4,
}

export const TaskSendStatusDesc: EnumDesc = {
  [TaskSendStatus.Pending]: {
    text: '待发送',
    label: '待发送',
    value: TaskSendStatus.Pending,
    status: 'default',
  },
  [TaskSendStatus.Success]: {
    text: '发送成功',
    label: '发送成功',
    value: TaskSendStatus.Success,
    status: 'success',
  },
  [TaskSendStatus.DeviceOffline]: {
    text: '发送失败',
    label: '发送失败',
    desc: '设备离线',
    status: 'error',
    value: TaskSendStatus.DeviceOffline,
  },
  [TaskSendStatus.AccountDiff]: {
    text: '发送失败，账号差异异常',
    label: '发送失败，账号差异异常',
    value: TaskSendStatus.AccountDiff,
    status: 'error',
  },
};
export enum JobExecStatus {
  /** 等待中 */
  Pending = 0,

  /** 执行失败 */
  Failed = 1,

  /** 执行完成 */
  Finished = 2,

  /** 执行中 */
  Executing = 3,
}

export const JobExecStatusDesc: EnumDesc = {
  [JobExecStatus.Pending]: {
    text: '待处理',
    label: '待处理',
    value: JobExecStatus.Pending,
    status: 'default',
  },
  [JobExecStatus.Failed]: {
    text: '执行失败',
    label: '执行失败',
    value: JobExecStatus.Failed,
    status: 'error',
  },
  [JobExecStatus.Finished]: {
    text: '执行完成',
    label: '执行完成',
    value: JobExecStatus.Finished,
    status: 'success',
  },
  [JobExecStatus.Executing]: {
    text: '执行中',
    label: '执行中',
    value: JobExecStatus.Executing,
    status: 'processing',
  },
};
