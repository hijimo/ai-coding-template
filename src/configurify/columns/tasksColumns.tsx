import React from 'react';
import { InfoCircleOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-table';
import { Badge, Popconfirm, Space, Tooltip } from 'antd';
import dayjs from 'dayjs';
import { DATE_FORMAT_FULL_TIME } from '@/variables';
import {
  JobExecStatus,
  JobExecStatusDesc,
  TaskRunModeDesc,
  TaskSendStatus,
  TaskSendStatusDesc,
} from '@/enums';
import type { Task } from '@/types';
import { createdRangeTime, createTime, creatorName, option } from './baseColumns';
import { deviceId, deviceName } from './deviceColumns';
import { JobId, robotName, taskName } from './jobsColumns';

const retryCount = {
  title: '重试次数',
  dataIndex: 'retry_count',
  className: 'nowrap',
  width: 100,
  search: false,
};

const taskStatus: ProColumns<Task> = {
  title: '任务状态',
  search: false,
  dataIndex: 'status',
  valueEnum: JobExecStatusDesc,
  fixed: 'right',
  width: 160,
  render: (_, r) => {
    const { text, status } = JobExecStatusDesc[r.status] || {};
    if (r.status === 0) {
      return <span>--</span>;
    }
    if (r.status === JobExecStatus.Failed && r.remark) {
      return (
        <Popconfirm
          title={
            <div style={{ maxHeight: 480, maxWidth: '80vw', overflow: 'auto' }}>{r.remark}</div>
          }
          icon={false}
          cancelText="关闭"
          okButtonProps={{
            style: {
              display: 'none',
            },
          }}
        >
          <Space>
            <Badge text={text} status={status} />
            <span className="text-gray-500 cursor">
              <InfoCircleOutlined />
            </span>
          </Space>
        </Popconfirm>
      );
    }

    return <Badge text={text} status={status} />;
  },
};
const triggerType: ProColumns<Task> = {
  title: '触发方式',
  dataIndex: 'triggerType',
  search: false,
  width: 120,
  valueEnum: TaskRunModeDesc,
  render: (_, r) => {
    const { text } = TaskRunModeDesc[r.triggerType] || {};
    if (r.triggerType === 0) {
      return <span>--</span>;
    }
    return <Badge text={text} />;
  },
};
const sendStatus: ProColumns<Task> = {
  title: '发送状态',
  dataIndex: 'sendStatus',
  className: 'nowrap',
  search: true,

  width: 120,
  valueEnum: TaskSendStatusDesc,
  render: (_, r) => {
    const { text, status, desc } = TaskSendStatusDesc[r.sendStatus] || {};
    if (r.sendStatus === TaskSendStatus.AccountDiff) {
      return (
        <Popconfirm
          title={
            <div style={{ maxHeight: 480, maxWidth: '80vw', overflow: 'auto' }}>
              账号异常，请检查账号是否被删除或禁用
            </div>
          }
          icon={false}
          cancelText="关闭"
          okButtonProps={{
            style: {
              display: 'none',
            },
          }}
        >
          <Space>
            <Badge text={text} status={status} />
            <span className="text-gray-500 cursor">
              <InfoCircleOutlined />
            </span>
          </Space>
        </Popconfirm>
      );
    }
    if (r.sendStatus > TaskSendStatus.Success) {
      return (
        <Popconfirm
          title={desc}
          icon={false}
          cancelText="关闭"
          okButtonProps={{
            style: {
              display: 'none',
            },
          }}
        >
          <Space>
            <Badge text={text} status={status} />
            <span className="text-gray-500 cursor">
              <InfoCircleOutlined />
            </span>
          </Space>
        </Popconfirm>
      );
    }

    return <Badge text={text} status={status} />;
  },
};

const execStartTime: ProColumns = {
  title: '执行开始时间',
  dataIndex: 'execStartTime',
  className: 'nowrap',
  search: false,
  width: 180,
  renderText: (_) => (_ ? dayjs(_).format(DATE_FORMAT_FULL_TIME) : '--'),
};
const execEndTime: ProColumns = {
  title: '执行结束时间',
  dataIndex: 'execEndTime',
  className: 'nowrap',
  search: false,
  width: 180,
  renderText: (_) => (_ ? dayjs(_).format(DATE_FORMAT_FULL_TIME) : '--'),
};
const deptName: ProColumns = {
  title: '产线',
  dataIndex: 'deptName',
  className: 'nowrap',
  search: false,
  width: 120,
};

export const taskColumns: Record<string, ProColumns> = {
  taskName,
  robotName,
  JobId,
  execStartTime,
  execEndTime,
  deptName,
  triggerType,

  deviceName,
  deviceId,
  retryCount,
  sendStatus,
  taskStatus,
  createdRangeTime,
  createTime: {
    ...createTime,

    // defaultSortOrder: 'descend',
  },
  creatorName,
  option,
};
