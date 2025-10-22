import React, { useCallback, useMemo, useRef } from 'react';
import type { ActionType } from '@ant-design/pro-components';
import { message, Popconfirm } from 'antd';
import dayjs from 'dayjs';
import { produce } from 'immer';
import { values as _values } from 'lodash-es';
import ReactJson from 'react-json-view';
import CommonTable from '@/components/CommonTable';
import OptionMenu from '@/components/CommonTable/OptionMenu';
import { useTableRequest } from '@/hooks/useTableRequest';
import { DATE_FORMAT_DATE, DATE_FORMAT_DATETIME_MINUTES } from '@/variables';
import { LogsDrawer, type LogsDrawerRef } from '@/pages/jobs/components/LogsDrawer';
import { useDeviceLog, useTaskLog } from '@/pages/jobs/hooks/useLogs';
import { taskColumns as tableColumns } from '@/configurify/columns/tasksColumns';
import { downloadFile } from '@/utils/download';
import { getTaskList } from '@/services/task';
import type { ResponsePaginationData, Task } from '@/types';
import type { JobsTableProps } from './types';

const HistoryTable: React.FC<JobsTableProps> = () => {
  const actionRef = useRef<ActionType>(null);
  const logsDrawerRef = useRef<LogsDrawerRef>(null);

  const { requestDeviceLog } = useDeviceLog();
  const { requestTaskLog } = useTaskLog();
  const fetchData = useTableRequest(
    getTaskList as unknown as (params: Record<string, unknown>) => Promise<ResponsePaginationData>,
    (params) => {
      const { created }: { created?: string[] } = params;
      return {
        startTime: created && dayjs(created[0]).format(DATE_FORMAT_DATETIME_MINUTES),
        endTime: created && dayjs(created[1]).format(DATE_FORMAT_DATETIME_MINUTES),
      };
    },
  );
  const handleDownloadDeviceLog = useCallback((r: Task) => {
    const d = dayjs(r.execStartTime).format(DATE_FORMAT_DATE);
    requestDeviceLog({
      deviceId: r.deviceId,
      logDate: d,
    }).then((r) => {
      if (r?.result?.fileUrl) {
        downloadFile(r.result.fileUrl);
      }
    });
  }, []);
  const handleDownloadTaskLog = useCallback((r: Task) => {
    requestTaskLog({
      taskId: r.id,
      taskTraceId: r.traceId,
    }).then((r) => {
      if (r?.result?.fileUrl) {
        downloadFile(r.result.fileUrl);
      }
    });
  }, []);
  const columns = useMemo(() => {
    return _values(
      produce(tableColumns, (draft) => {
        draft.option!.render = (_, jobRecord) => {
          const r = jobRecord as Task;
          return (
            <OptionMenu>
              <a key="logs" onClick={() => logsDrawerRef.current?.open(r.execId)}>
                明细
              </a>
              <Popconfirm
                className="fftes"
                trigger="click"
                color="white"
                icon={false}
                cancelText="关闭"
                okButtonProps={{
                  style: {
                    display: 'none',
                  },
                }}
                title={
                  <ReactJson
                    style={{ width: 480 }}
                    // theme="rjv-default"
                    name="参数"
                    collapsed={1}
                    src={JSON.parse(r.args || '{}')}
                  />
                }
              >
                <a key="edit">参数</a>
              </Popconfirm>
              <a
                key="TraceId"
                onClick={() => {
                  window.navigator.clipboard.writeText(r.traceId);
                  message.info('复制成功');
                }}
              >
                TraceId
              </a>
              <a key="taskLog" onClick={() => handleDownloadTaskLog(r)}>
                任务日志
              </a>
              <a key="deviceLog" onClick={() => handleDownloadDeviceLog(r)}>
                客户端日志
              </a>
            </OptionMenu>
          );
        };
      }),
    );
  }, [handleDownloadTaskLog, handleDownloadTaskLog]);

  return (
    <>
      <CommonTable
        headerTitle="运行记录"
        scroll={{ x: 'max-content' }}
        rowKey="id"
        actionRef={actionRef}
        request={fetchData}
        columns={columns}
      />
      <LogsDrawer ref={logsDrawerRef} />
    </>
  );
};

export default HistoryTable;
