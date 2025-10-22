import React from 'react';
import type { ProColumns } from '@ant-design/pro-table';
import { Badge, Popconfirm, Table } from 'antd';
import ColumnEllipsisWrap from '@/components/CommonTable/ColumnEllipsisWrap';
import { JobSelect, RobotSelect } from '@/components/DataSelect';
import { SwitchOptions, TaskRunModeDesc2 } from '@/enums';
import { getTipsText } from '@/utils/schedule';
import type { Job } from '@/types';
import { createTime, creatorName, option } from './baseColumns';
import { deviceId, deviceName } from './deviceColumns';

export const robotName: ProColumns<unknown> = {
  title: '机器人名称',
  dataIndex: 'robotName',
  className: 'nowrap',
  ellipsis: true,
  width: 200,
  search: false,
};
export const rpaAppId: ProColumns = {
  title: '机器人名称',
  dataIndex: 'robotId',
  renderFormItem: () => <RobotSelect />,
  className: 'nowrap',
  hideInTable: true,
};

const rpaAppName: ProColumns<unknown> = {
  title: '机器人名称',
  dataIndex: 'name_cn',
  className: 'nowrap',
  ellipsis: true,
  width: 200,
};

export const accountList: ProColumns<Job> = {
  title: '运行账号',
  dataIndex: 'accountList',
  className: 'nowrap ',
  search: false,
  width: 180,
  ellipsis: true,
  render: (_, r) => {
    if (r.accountList?.length > 1) {
      const columns = [
        {
          title: '账号',
          dataIndex: 'account',
        },
        {
          title: '店铺名称',
          dataIndex: 'shopName',
        },
      ];
      return (
        <Popconfirm
          title={
            <div
              style={{
                maxHeight: 600,
                overflowY: 'auto',
              }}
            >
              <Table size="small" columns={columns} dataSource={r.accountList} pagination={false} />
            </div>
          }
          icon={false}
          okButtonProps={{
            style: { display: 'none' },
          }}
          cancelText="关闭"
        >
          <a>{`多账号(${r.accountList?.length})`}</a>
        </Popconfirm>
      );
    }
    if (r.accountList?.length === 1) {
      return (
        <ColumnEllipsisWrap width={180}>
          <span>{`${r.accountList[0].account}(${r.accountList[0].shopName})`}</span>
        </ColumnEllipsisWrap>
      );
    }
    return <span>--</span>;
  },
};
const tipsText: ProColumns = {
  title: '执行频率',
  search: false,
  dataIndex: 'tipsText',
  className: 'nowrap',
  width: 180,
  ellipsis: true,
  render: (_, record) => {
    try {
      const cron = JSON.parse(record.cronFields);
      return (
        <ColumnEllipsisWrap width={180}>
          {getTipsText({
            period: record.type,
            minutes: cron.Minutes,
            weekly: cron.Weekly,
            hours: cron.Hours,
            days: cron.Days,
          }) || '--'}
        </ColumnEllipsisWrap>
      );
    } catch {
      return <span>--</span>;
    }
  },
};

export const execCount: ProColumns<unknown> = {
  title: '已执行次数',
  dataIndex: 'execCount',
  className: 'nowrap',
  search: false,
  width: 120,
};
export const nextExecTime: ProColumns<unknown> = {
  title: '下次执行时间',
  dataIndex: 'nextExecTime',
  className: 'nowrap',
  width: 180,
  search: false,
};

export const triggerType: ProColumns<unknown> = {
  title: '触发方式',
  dataIndex: 'triggerType',
  className: 'nowrap',
  hideInTable: true,
  valueEnum: TaskRunModeDesc2,
};

export const taskName: ProColumns = {
  title: '任务名称',
  dataIndex: 'taskName',
  className: 'nowrap',
  search: false,
};
export const JobId: ProColumns<unknown> = {
  title: '任务名称',
  dataIndex: 'jobId',
  className: 'nowrap',
  hideInTable: true,
  renderFormItem: () => <JobSelect />,
};

export const enabled: ProColumns<Job> = {
  title: '状态',
  dataIndex: 'enabled',
  className: 'nowrap',
  valueType: 'select',
  fixed: 'right',
  width: 120,
  fieldProps: {
    options: SwitchOptions,
  },
  render: (_, record) =>
    record.enabled ? <Badge status="success" text="启用" /> : <Badge status="error" text="禁用" />,
};

export const addTaskColumns: Record<string, ProColumns> = {
  rpaAppName,
  option,
};
export const jobColumns: Record<string, ProColumns> = {
  taskName: {
    ...taskName,
    search: true,
  },
  triggerType,
  rpaAppId,
  robotName,
  accountList,
  nextExecTime,
  tipsText,
  deviceName,
  execCount,
  deviceId,

  creatorName,
  createTime,
  enabled,
  option,
};
