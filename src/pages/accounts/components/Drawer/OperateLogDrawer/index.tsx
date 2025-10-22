// @ts-nocheck

import React, { forwardRef, useImperativeHandle, useState } from 'react';
import { Drawer } from 'antd';
import dayjs from 'dayjs';
import CommonTable from '@/components/CommonTable';
import { useTableRequest } from '@/hooks/useTableRequest';
import { DATE_FORMAT_FULL_TIME } from '@/variables';
import { OperationTypeDesc } from '@/enums';
import { getAccountOperateLog } from '@/services/account'; // 需要添加这个服务接口
import type { AccountDetailData } from '@/types';

export type OperateLogDrawerRef = {
  open: (record: AccountDetailData) => void;
};

const OperateLogDrawer = forwardRef<OperateLogDrawerRef>((_, ref) => {
  const [visible, setVisible] = useState(false);
  const [record, setRecord] = useState<AccountDetailData>();

  const fetchData = useTableRequest(getAccountOperateLog);
  useImperativeHandle(ref, () => ({
    open: async (r) => {
      setRecord(r);
      setVisible(true);
    },
  }));

  const columns = [
    {
      title: '操作类型',
      dataIndex: 'log_type',
      width: 100,
      valueEnum: OperationTypeDesc,
    },
    {
      title: '操作人',
      width: 140,
      dataIndex: 'creator_name',
    },
    {
      title: '时间',
      width: 180,
      dataIndex: 'created',
      renderText: (t) => dayjs(t).format(DATE_FORMAT_FULL_TIME),
    },
    {
      title: '备注',
      dataIndex: 'remark',
    },
  ];

  return (
    <Drawer
      title="操作日志"
      width={800}
      open={visible}
      onClose={() => {
        setTimeout(() => {
          setRecord(undefined);
        }, 500);
        setVisible(false);
      }}
      destroyOnHidden
    >
      <CommonTable
        rowKey="id"
        columns={columns}
        search={false}
        params={{
          account_id: record?.account_id,
        }}
        toolBarRender={false}
        request={fetchData}
      />
    </Drawer>
  );
});

export default OperateLogDrawer;
