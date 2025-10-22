import type { ProColumns } from '@ant-design/pro-components';
import { Popconfirm } from 'antd';
import dayjs from 'dayjs';
import { au } from 'react-router/dist/development/register-COAKzST_';
import ColumnEllipsisWrap from '@/components/CommonTable/ColumnEllipsisWrap';
import { DATE_FORMAT_FULL_TIME } from '@/variables';
import { RPA_TASK_STATUS_DESC } from '@/enums';
import { formatErrorMessage } from '@/utils/rpa';
import type { JobRunLogData } from '@/types/job';
import { createTime } from './baseColumns';

/**
 * 店铺名称列
 */
export const shopName: ProColumns<JobRunLogData> = {
  title: '店铺名称',
  dataIndex: 'shopName',
  ellipsis: true,
};

/**
 * 输入平台账号列
 */
export const inputPlatformAccount: ProColumns<JobRunLogData> = {
  title: '导入平台账号',
  dataIndex: 'inputPlatformAccount',
  width: 150,
  ellipsis: true,
};

/**
 * 输出平台账号列
 */
export const outputPlatformAccount: ProColumns<JobRunLogData> = {
  title: '导出平台账号',
  dataIndex: 'outputPlatformAccount',
  width: 150,
  ellipsis: true,
};

/**
 * 状态列
 */
export const status: ProColumns<JobRunLogData> = {
  title: '状态',
  dataIndex: 'status',
  width: 100,
  search: false,
  fixed: 'right',
  valueEnum: RPA_TASK_STATUS_DESC,
};

/**
 * 开始时间列
 */
export const startTime: ProColumns<JobRunLogData> = {
  title: '开始时间',
  dataIndex: 'startTime',
  width: 180,
  search: false,
  render: (_, r) => (r.startTime ? dayjs(r.startTime).format(DATE_FORMAT_FULL_TIME) : '--'),
};

/**
 * 结束时间列
 */
export const endTime: ProColumns<JobRunLogData> = {
  title: '结束时间',
  dataIndex: 'endTime',
  width: 180,
  search: false,
  render: (_, r) => (r.endTime ? dayjs(r.endTime).format(DATE_FORMAT_FULL_TIME) : '--'),
};

/**
 * 重试次数列
 */
export const retryCount: ProColumns<JobRunLogData> = {
  title: '重试次数',
  dataIndex: 'retryCount',
  width: 100,
  search: false,
};

/**
 * 备注列
 */
export const remark: ProColumns<JobRunLogData> = {
  title: '备注',
  dataIndex: 'remark',
  width: 200,
  className: 'nowrap',
  ellipsis: true,
  fixed: 'right',
  render: (_, r) =>
    r?.remark ? (
      <a>
        <ColumnEllipsisWrap width={200}>
          <Popconfirm
            icon={false}
            title={
              <div style={{ maxHeight: 480, maxWidth: '80vw', overflow: 'auto' }}>
                {formatErrorMessage(r?.remark || '') || '--'}
              </div>
            }
          >
            {formatErrorMessage(r?.remark || '') || '--'}
          </Popconfirm>
        </ColumnEllipsisWrap>
      </a>
    ) : (
      '--'
    ),
  search: false,
};

export const jobLogColumns = {
  shopName,
  inputPlatformAccount,
  outputPlatformAccount,
  status,

  startTime,

  endTime,
  retryCount,
  remark,
  createTime,
};
