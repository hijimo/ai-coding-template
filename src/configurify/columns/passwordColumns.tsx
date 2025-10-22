import React from 'react';
import type { ProColumns } from '@ant-design/pro-table';
import { Tag, Tooltip } from 'antd';
import { SwitchDesc2 } from '@/enums';
import { option } from './baseColumns';
import styles from './passwordColumns.module.css';

/**
 * 将文本中间部分用省略号替换
 * @param text 原始文本
 * @param maxLength 最大长度
 * @returns 处理后的文本
 */
const truncateMiddle = (text: string, maxLength = 20): string => {
  if (!text || text.length <= maxLength) {
    return text;
  }

  const start = Math.ceil((maxLength - 3) / 2);
  const end = Math.floor((maxLength - 3) / 2);

  return `${text.slice(0, start)}...${text.slice(-end)}`;
};

const plaform: ProColumns = {
  title: '平台',
  search: false,
  width: 180,
  dataIndex: 'plaform',
  className: 'nowrap',
  render: (_, record) => <div>{record.menu_name || '--'}</div>,
};

const name: ProColumns = {
  title: '名称',
  search: false,
  // width: 400,
  dataIndex: 'name',
  className: 'nowrap',
};

export const status: ProColumns<unknown> = {
  title: '店铺状态',
  dataIndex: 'shop_status',
  className: 'nowrap',
  width: 100,
  valueEnum: SwitchDesc2,
};

const accountDetail: ProColumns = {
  title: '账号',
  width: 200,
  search: false,
  sorter: true,
  dataIndex: 'account',
  className: 'nowrap',
};

const lastLogin: ProColumns = {
  title: '最后登录情况',
  search: false,
  dataIndex: 'detail',
  hideInTable: true,
  className: 'nowrap',
  render: () => '123123',
};

const group: ProColumns = {
  title: '标签分组',
  search: false,
  ellipsis: true,
  width: 200,
  // ellipsis: true,
  dataIndex: 'group_name',
  className: 'nowrap',
};

export const accountColumns: Record<string, ProColumns<unknown>> = {
  plaform,
  accountDetail,
  name,
  status,

  lastLogin,
  group,
  option: { ...option, width: 140 },
};
