import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { Drawer } from 'antd';
import { values as _values } from 'lodash-es';
import CommonTable from '@/components/CommonTable';
import { useTableRequest } from '@/hooks/useTableRequest';
import { jobLogColumns } from '@/configurify/columns/jobLogColumns';
import { getJobRunLogs } from '@/services/job';
import type { JobRunLogData, ResponsePaginationData } from '@/types';
import type { LogsDrawerProps, LogsDrawerRef } from './interface';

/**
 * 任务运行日志抽屉组件
 */
export const LogsDrawer = forwardRef<LogsDrawerRef, LogsDrawerProps>((props, ref) => {
  const [visible, setVisible] = useState(false);
  const [execId, setExecId] = useState<number | undefined>();
  const actionRef = useRef<ActionType>(null);

  useImperativeHandle(ref, () => ({
    open: (id?: number) => {
      setExecId(id);
      setVisible(true);
    },
    close: () => {
      setVisible(false);
      setExecId(undefined);
    },
  }));

  const fetchData = useTableRequest(
    getJobRunLogs as unknown as (
      params: Record<string, unknown>,
    ) => Promise<ResponsePaginationData>,
    (params) => ({
      ...params,
      execId,
    }),
  );

  const handleClose = () => {
    setVisible(false);
    setExecId(undefined);
  };

  const columns = _values(jobLogColumns) as ProColumns<JobRunLogData, 'text'>[];

  return (
    <Drawer title="任务运行日志" width={1200} open={visible} onClose={handleClose} destroyOnClose>
      <CommonTable
        headerTitle="日志列表"
        scroll={{ x: 'max-content' }}
        rowKey="id"
        actionRef={actionRef}
        request={fetchData}
        columns={columns}
        search={false}
        toolBarRender={() => []}
        options={false}
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/总共 ${total} 条`,
        }}
      />
    </Drawer>
  );
});

LogsDrawer.displayName = 'LogsDrawer';
