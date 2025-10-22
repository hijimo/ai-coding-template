import React, { useCallback, useMemo, useRef, useState } from 'react';
import { FooterToolbar } from '@ant-design/pro-components';
import type { ActionType, ProColumns } from '@ant-design/pro-table';
import { useMutation } from '@tanstack/react-query';
import { Button, message, Modal, Popconfirm, Table, Tag } from 'antd';
import { produce } from 'immer';
import { values as _values } from 'lodash-es';
import CommonTable from '@/components/CommonTable';
import OptionMenu from '@/components/CommonTable/OptionMenu';
import { useTableRequest } from '@/hooks/useTableRequest';
import ShopMapPopConfirm from '@/pages/accounts/components/ShopMapPopConfirm';
import { useAccountStore } from '@/pages/accounts/store/accountStore';
import { accountColumns as tableColumns } from '@/configurify/columns/passwordColumns';
import { AccountShopType } from '@/enums';
import { truncateMiddle } from '@/utils/word';
import { batchDeleteAccount, deleteAccount, getAccountList } from '@/services/account';
import type { AccountDetailData } from '@/types/account';
import styles from './index.module.css';

type PasswordTableProps = {
  onRowEditClick: (record: AccountDetailData) => void;
  onRowOperateLogClick: (record: AccountDetailData) => void;
  onRowPasswordClick: (record: AccountDetailData) => void;
  onPasswordBatchUpdateClick?: (record: AccountDetailData[]) => void;
  onGroupBatchUpdateClick?: (record: AccountDetailData[]) => void;
  actionRef?: React.MutableRefObject<ActionType>;
};
const PasswordTable: React.FC<PasswordTableProps> = ({
  onRowEditClick,
  onRowOperateLogClick,
  onRowPasswordClick,
  onPasswordBatchUpdateClick,
  onGroupBatchUpdateClick,
  actionRef,
}) => {
  // const actionRef = useRef<ActionType>();
  const tableParams = useAccountStore((state) => state.tableParams);

  const [selectedRowsState, setSelectedRows] = useState<AccountDetailData[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const reloadTable = (): void => {
    actionRef.current?.reload(false);
  };

  const { mutateAsync: mutateRemoveAccountInfo, isPending: removeAccountInfoLoading } = useMutation(
    {
      mutationFn: (data: number) => deleteAccount(data),
      onSuccess: (d) => {
        if (d.code === 0) {
          message.success('删除成功');
          reloadTable();
        }
      },
    },
  );

  // 批量删除账号
  const { mutateAsync: mutateBatchDeleteAccount, isPending: isBatchDeleting } = useMutation({
    mutationFn: (ids: number[]) => batchDeleteAccount(ids),
    onSuccess: (d) => {
      if (d.code === 0) {
        message.success('批量删除成功');
        reloadTable();
        setSelectedRowKeys([]);
        setSelectedRows([]);
      }
    },
  });

  const handleRemove = useCallback(
    async (record: AccountDetailData): Promise<void> => {
      await mutateRemoveAccountInfo(record.id);
    },
    [mutateRemoveAccountInfo],
  );

  const handleBatchDelete = (): void => {
    const ids: number[] = (selectedRowKeys || [])
      .map((k) => (typeof k === 'string' ? Number(k) : k))
      .filter((id) => typeof id === 'number');

    if (!ids.length) {
      message.warning('请先选择要删除的账号');
      return;
    }

    (async () => {
      Modal.confirm({
        title: '批量删除账号',
        content: (
          <div style={{ height: 100 }}>
            <div>确定删除所选的 {ids.length} 个账号？删除后不可恢复！</div>
          </div>
        ),
        okText: '确认删除',
        cancelText: '取消',
        icon: null,
        okButtonProps: {
          loading: isBatchDeleting,
        },
        onOk: () => mutateBatchDeleteAccount(ids),
      });
    })();
  };

  const handleBatchModifyPassword = (): void => {
    if (!selectedRowsState.length) {
      message.warning('请先选择要修改密码的账号');
    }
    onPasswordBatchUpdateClick?.(selectedRowsState);
  };

  const handleBatchModifyGroup = (): void => {
    if (!selectedRowsState.length) {
      message.warning('请先选择要修改分组的账号');
    }
    onGroupBatchUpdateClick?.(selectedRowsState);
  };

  const renderName = useCallback((_: React.ReactNode, record: AccountDetailData) => {
    const shopMapPopConfirm = record?.shop_id || record?.shop_ids?.length > 0;
    return (
      <div className={styles.account}>
        <div className={styles.b}>
          <div className={styles.shopname}>
            <div className={styles.text}>
              {shopMapPopConfirm && record?.account_shop_type === AccountShopType.Multiple && (
                <ShopMapPopConfirm id={record.id}>
                  <a>
                    {truncateMiddle(record.shop_name?.split(',')?.[0] || '--', 20)} 等
                    {record.shop_ids?.length}个店铺
                  </a>
                </ShopMapPopConfirm>
              )}
              {shopMapPopConfirm && record?.account_shop_type !== AccountShopType.Multiple && (
                <ShopMapPopConfirm id={record.id}>
                  <a>
                    <span>{truncateMiddle(record.shop_name || '--', 20)}</span>
                  </a>
                </ShopMapPopConfirm>
              )}
              {!shopMapPopConfirm && <span>{truncateMiddle(record.shop_name || '--', 20)}</span>}
            </div>
            <div className={styles.tags}>{!!record.shop_id && <Tag color="#1677ff">ERP</Tag>}</div>
          </div>
        </div>
      </div>
    );
  }, []);
  const columns = useMemo(() => {
    return _values(
      produce(tableColumns, (draft) => {
        draft.name!.render = renderName;
        draft.option!.render = (_, record) => {
          const typedRecord = record as AccountDetailData;
          return (
            <OptionMenu>
              <a key="edit" onClick={() => onRowEditClick?.(typedRecord)}>
                编辑
              </a>
              <a key="operateLog" onClick={() => onRowOperateLogClick?.(typedRecord)}>
                操作日志
              </a>
              <a key="password" onClick={() => onRowPasswordClick?.(typedRecord)}>
                修改密码
              </a>
              <Popconfirm
                title="移除账号"
                description="是否删除该账号？删除后不可恢复哦！"
                okText="确认删除"
                cancelText="取消"
                okButtonProps={{
                  loading: removeAccountInfoLoading,
                }}
                onConfirm={() => handleRemove(typedRecord)}
              >
                <a key="remove">移除账号</a>
              </Popconfirm>
            </OptionMenu>
          );
        };
      }),
    );
  }, [
    renderName,
    handleRemove,
    onRowEditClick,
    onRowOperateLogClick,
    onRowPasswordClick,
    removeAccountInfoLoading,
  ]);

  const fetchData = useTableRequest(getAccountList);

  return (
    <>
      <CommonTable
        scroll={{ x: 'max-content' }}
        rowKey="id"
        actionRef={actionRef}
        rowSelection={{
          selections: [Table.SELECTION_ALL, Table.SELECTION_INVERT],
          preserveSelectedRowKeys: true,
          selectedRowKeys,
          onChange: (keys, rows: AccountDetailData[]) => {
            setSelectedRowKeys(keys);
            setSelectedRows(rows);
          },
        }}
        request={fetchData}
        search={false}
        columns={columns as ProColumns<AccountDetailData, 'text'>[]}
        params={tableParams}
        toolBarRender={false}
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
              个账号 &nbsp;&nbsp;
              <a
                style={{ marginInlineStart: 8 }}
                onClick={() => {
                  setSelectedRowKeys([]);
                  setSelectedRows([]);
                }}
              >
                取消选择
              </a>
            </div>
          }
        >
          <Button onClick={handleBatchModifyPassword}>批量修改密码</Button>
          <Button onClick={handleBatchModifyGroup}>批量修改分组</Button>
          <Button danger onClick={handleBatchDelete}>
            批量删除
          </Button>
        </FooterToolbar>
      )}
    </>
  );
};

export default PasswordTable;
