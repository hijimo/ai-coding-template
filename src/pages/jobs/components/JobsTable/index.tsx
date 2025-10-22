import React, { useCallback, useMemo, useRef, useState } from 'react';
import { CarryOutOutlined, CodeOutlined, DownOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { FooterToolbar } from '@ant-design/pro-components';
import { Button, Dropdown, Popconfirm, Space, Table, type MenuProps } from 'antd';
import { produce } from 'immer';
import { values as _values } from 'lodash-es';
import ReactJson from 'react-json-view';
import CommonTable from '@/components/CommonTable';
import OptionMenu from '@/components/CommonTable/OptionMenu';
import { useJobDelete, useJobSendTask, useJobUpdateStatus } from '@/hooks/services/job';
import { useTableRequest } from '@/hooks/useTableRequest';
import JobCreateDrawer, { type JobCreateDrawerRef } from '@/pages/jobs/components/JobCreateDrawer';
import { jobColumns as tableColumns } from '@/configurify/columns/jobsColumns';
import { TaskRunMode } from '@/enums/jobs';
import { getJobList } from '@/services/job';
import type { Job, ResponsePaginationData } from '@/types';
import type { JobsTableProps } from './types';

const JobsTable: React.FC<JobsTableProps> = () => {
  const actionRef = useRef<ActionType>(null);
  const createDrawerRef = useRef<JobCreateDrawerRef>(null);
  const [selectedRowsState, setSelectedRows] = useState<Job[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const { mutateAsync: deleteMutate } = useJobDelete();
  const { mutateAsync: updateStatusMutate } = useJobUpdateStatus();
  const { mutateAsync: sendTaskMutate } = useJobSendTask();

  const fetchData = useTableRequest(
    getJobList as unknown as (params: Record<string, unknown>) => Promise<ResponsePaginationData>,
  );

  /**
   * 编辑任务
   */
  const handleRowEdit = useCallback((record: Job) => {
    // TODO: 实现编辑功能，跳转到编辑页面或打开编辑弹窗

    createDrawerRef.current?.open({
      ...record,
      triggerType: record.triggerType || TaskRunMode.Scheduled,
    });
    // 这里可以添加路由跳转或打开编辑弹窗的逻辑
    // 例如: navigate(`/jobs/edit/${record.id}`);
  }, []);

  /**
   * 立即运行任务
   */
  const handleRun = useCallback(
    async (record: Job) => {
      sendTaskMutate({
        data: {
          id: record.id,
        },
      });
    },
    [sendTaskMutate],
  );

  /**
   * 删除单个任务
   */
  const handleRemove = useCallback(
    async (row: Job) => {
      deleteMutate({
        data: {
          id: row.id,
        },
      }).then(() => {
        actionRef.current?.reload();
      });
    },
    [deleteMutate],
  );

  /**
   * 更新任务状态
   */
  const handleUpdateState = useCallback(
    async (row: Job) => {
      updateStatusMutate({
        data: {
          id: row.id,
          enable: !row.enabled,
        },
      }).then(() => {
        actionRef.current?.reload();
      });
    },
    [updateStatusMutate],
  );

  const columns = useMemo(() => {
    return _values(
      produce(tableColumns, (draft) => {
        draft.option!.render = (_, jobRecord) => {
          const typedRecord = jobRecord as Job;
          return (
            <OptionMenu>
              <a key="edit" onClick={() => handleRowEdit(typedRecord)}>
                编辑
              </a>
              <a key="run" onClick={() => handleRun(typedRecord)}>
                立即运行
              </a>
              <a key="enable" onClick={() => handleUpdateState(typedRecord)}>
                {typedRecord.enabled ? '禁用' : '启用'}
              </a>
              <Popconfirm
                title="确认要删除这个任务吗？"
                onConfirm={() => handleRemove(typedRecord)}
              >
                <a key="remove">删除</a>
              </Popconfirm>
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
                    src={JSON.parse(typedRecord.args || '{}')}
                  />
                }
              >
                <a key="edit">参数</a>
              </Popconfirm>
            </OptionMenu>
          );
        };
      }),
    );
  }, [handleRowEdit, handleRun, handleRemove, handleUpdateState]);

  const handleSuccess = () => {
    actionRef.current?.reload();
  };

  const items: MenuProps['items'] = useMemo(() => {
    return [
      {
        label: '手动任务',
        key: TaskRunMode.Manual,
        icon: <CodeOutlined />,
      },
      {
        label: '计划任务',
        key: TaskRunMode.Scheduled,
        icon: <CarryOutOutlined />,
      },
    ];
  }, []);

  const handleMenuClick = useCallback(({ key }: { key: string }) => {
    createDrawerRef.current?.open(null, { triggerType: Number(key) as TaskRunMode });
  }, []);

  const menuProps = useMemo(() => {
    return {
      items,
      onClick: handleMenuClick,
    };
  }, [items, handleMenuClick]);

  return (
    <>
      <CommonTable
        headerTitle="任务列表"
        scroll={{ x: 'max-content' }}
        rowKey="id"
        actionRef={actionRef}
        rowSelection={{
          selections: [Table.SELECTION_ALL, Table.SELECTION_INVERT],
          preserveSelectedRowKeys: true,
          selectedRowKeys,
          onChange: (keys, rows: Job[]) => {
            setSelectedRowKeys(keys);
            setSelectedRows(rows);
          },
        }}
        request={fetchData}
        columns={columns as ProColumns<Job, 'text'>[]}
        toolBarRender={() => [
          <Dropdown menu={menuProps}>
            <Button key="add">
              <Space>
                新建任务
                <DownOutlined />
              </Space>
            </Button>
          </Dropdown>,
        ]}
      />
      {selectedRowsState?.length > 0 && (
        <FooterToolbar
          extra={
            <div>
              已选择{' '}
              <a
                style={{
                  fontWeight: 600,
                }}
              >
                {selectedRowsState.length}
              </a>{' '}
              项 &nbsp;&nbsp;
              <span>
                任务执行总次数{' '}
                {selectedRowsState.reduce((pre, item) => pre + (item.execCount ?? 0), 0)} 次
              </span>
            </div>
          }
        >
          <Button
            onClick={() => {
              setSelectedRowKeys([]);
              setSelectedRows([]);
            }}
          >
            取消选择
          </Button>
        </FooterToolbar>
      )}
      <JobCreateDrawer ref={createDrawerRef} onSuccess={handleSuccess} />
    </>
  );
};

export default JobsTable;
