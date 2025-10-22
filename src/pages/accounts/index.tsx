import React, { useCallback, useRef } from 'react';
import type { ActionType } from '@ant-design/pro-table';
import { Card } from 'antd';
import classNames from 'classnames';
import PageContainer from '@/components/PageContainer';
import AccountBatchImportDrawer from '@/pages/accounts/components/Drawer/AccountBatchImportDrawer';
import { type AccountBatchImportDrawerRef } from '@/pages/accounts/components/Drawer/AccountBatchImportDrawer/types';
import AccountCreateDrawer, {
  type AccountCreateDrawerRef,
} from '@/pages/accounts/components/Drawer/AccountCreateDrawer';
import AccountGroupDrawer, {
  type AccountGroupDrawerRef,
} from '@/pages/accounts/components/Drawer/AccountGroupDrawer';
import OperateLogDrawer, {
  type OperateLogDrawerRef,
} from '@/pages/accounts/components/Drawer/OperateLogDrawer';
import GroupBatchModifyModal, {
  type GroupBatchModifyModalRef,
} from '@/pages/accounts/components/GroupBatchModifyModal';
import PasswordBatchModifyModal, {
  type PasswordBatchModifyModalRef,
} from '@/pages/accounts/components/PasswordBatchModifyModal';
import PasswordModifyModal, {
  type PasswordModifyModalRef,
} from '@/pages/accounts/components/PasswordModifyModal';
import Table from '@/pages/accounts/components/Table';
import { useAccountStore } from '@/pages/accounts/store/accountStore';
import type { AccountDetailData } from '@/types/account';
import SearchCard, { type SearchFormData } from './components/SearchCard';
import styles from './index.module.css';

// 账号管理页面
const AccountManagement: React.FC = () => {
  const groupDrawerRef = useRef<AccountGroupDrawerRef>(null);
  const accountBatchImportDrawerRef = useRef<AccountBatchImportDrawerRef>(null);
  const accountCreateDrawerRef = useRef<AccountCreateDrawerRef>(null);
  const operateLogDrawerRef = useRef<OperateLogDrawerRef>(null);
  const passwordModifyModalRef = useRef<PasswordModifyModalRef>(null);
  const passwordBatchModifyModalRef = useRef<PasswordBatchModifyModalRef>(null);
  const groupBatchModifyModalRef = useRef<GroupBatchModifyModalRef>(null);
  const actionRef = useRef<ActionType>();

  const setTableParams = useAccountStore((state) => state.setTableParams);

  // 事件处理
  const handleSearch = useCallback(
    (formData: SearchFormData) => {
      const { p_menu_id, menu_id, ...others } = formData;
      setTableParams({
        ...(p_menu_id !== -1 && { p_menu_id }),
        ...(menu_id !== -1 && { menu_id }),
        ...others,
      });
    },
    [setTableParams],
  );

  const handleAccountAddClick = useCallback(() => {
    // 添加账号按钮点击处理
    accountCreateDrawerRef.current?.open();
  }, []);

  const handleBatchImportClick = useCallback(() => {
    // 批量导入按钮点击处理
    accountBatchImportDrawerRef.current?.open();
  }, []);

  const handleGroupClick = useCallback(() => {
    // 分组管理按钮点击处理
    groupDrawerRef.current?.open();
  }, []);

  const handleReloadTable = useCallback(() => {
    actionRef.current?.reload(false);
  }, []);

  const handleRowEditClick = useCallback((record: AccountDetailData) => {
    accountCreateDrawerRef.current?.open(record);
  }, []);

  const handleRowOperateLogClick = useCallback((record: AccountDetailData) => {
    operateLogDrawerRef.current?.open(record);
  }, []);

  const handleRowPasswordClick = useCallback((record: AccountDetailData) => {
    passwordModifyModalRef.current?.open(record);
  }, []);
  const handleBatchPasswordUpdateClick = useCallback((records: AccountDetailData[]) => {
    passwordBatchModifyModalRef.current?.open(records);
  }, []);
  const handleBatchGroupUpdateClick = useCallback((records: AccountDetailData[]) => {
    groupBatchModifyModalRef.current?.open(records);
  }, []);

  return (
    <PageContainer
      className={classNames(styles.page, 'min-h-screen bg-gray-50')}
      extraContent={
        <SearchCard
          onSearch={handleSearch}
          onAccountAddClick={handleAccountAddClick}
          onBatchImportClick={handleBatchImportClick}
          onGroupClick={handleGroupClick}
        />
      }
    >
      {/* 搜索卡片 */}
      <div className="mt-4" />
      <Card className="mt-4">
        <Table
          actionRef={actionRef}
          onPasswordBatchUpdateClick={handleBatchPasswordUpdateClick}
          onGroupBatchUpdateClick={handleBatchGroupUpdateClick}
          onRowEditClick={handleRowEditClick}
          onRowOperateLogClick={handleRowOperateLogClick}
          onRowPasswordClick={handleRowPasswordClick}
        />
      </Card>
      {/* 创建账号 */}
      <AccountCreateDrawer ref={accountCreateDrawerRef} onSuccess={handleReloadTable} />
      {/* 分组管理 */}
      <AccountGroupDrawer ref={groupDrawerRef} />
      {/* 批量导入 */}
      <AccountBatchImportDrawer ref={accountBatchImportDrawerRef} onSuccess={handleReloadTable} />
      {/* 操作日志 */}
      <OperateLogDrawer ref={operateLogDrawerRef} />
      {/* 密码修改 */}
      <PasswordModifyModal ref={passwordModifyModalRef} />
      {/* 批量密码修改 */}
      <PasswordBatchModifyModal ref={passwordBatchModifyModalRef} onSuccess={handleReloadTable} />
      {/* 批量分组修改 */}
      <GroupBatchModifyModal ref={groupBatchModifyModalRef} onSuccess={handleReloadTable} />
    </PageContainer>
  );
};

export default AccountManagement;
