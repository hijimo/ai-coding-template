import React from 'react';
import type { ProColumns } from '@ant-design/pro-table';
import ColumnEllipsisWrap from '@/components/CommonTable/ColumnEllipsisWrap';
import { DeviceSelect } from '@/components/DataSelect/DeviceSelect';

export const deviceName: ProColumns = {
  title: '绑定设备',
  dataIndex: 'deviceName',

  search: false,
  render: (_, r) => {
    return (
      <ColumnEllipsisWrap>
        <a target="_blank" rel="noreferrer" href={`/devices?id=${r.deviceId}`}>
          {r.deviceName || r.deviceId}
        </a>
      </ColumnEllipsisWrap>
    );
  },
};

export const deviceId: ProColumns = {
  title: '绑定设备',
  dataIndex: 'deviceId',
  renderFormItem: () => <DeviceSelect />,
  className: 'nowrap',
  hideInTable: true,
};
