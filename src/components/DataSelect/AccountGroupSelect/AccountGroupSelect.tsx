import React, { forwardRef, useCallback, useImperativeHandle, useRef } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { Button, Select } from 'antd';
import { AccountGroupEditDrawer } from '@/pages/accounts/components/AccountGroupEditDrawer';
import type { AccountGroupEditDrawerRef } from '@/pages/accounts/components/AccountGroupEditDrawer';
import { getAccountGroupList } from '@/services/account';
import type { AccountGroupData } from '@/types';
import type { AccountGroupSelectProps, AccountGroupSelectRef } from './interface';
import styles from './styles.module.css';

const AccountGroupSelect = forwardRef<AccountGroupSelectRef, AccountGroupSelectProps>(
  ({ showAddButton = true, addButtonText = '添加分组', onRefresh, ...selectProps }, ref) => {
    const drawerRef = useRef<AccountGroupEditDrawerRef>(null);

    // 使用 react-query 获取分组数据
    const {
      data: groupList,
      isLoading,
      refetch,
    } = useQuery({
      queryKey: ['getAccountGroupList'],
      queryFn: getAccountGroupList,
      select: (res) => res.result?.data || [],
      // enabled: false,
      // staleTime: 1000, // 5分钟缓存
    });

    // 转换为 Select 需要的 options 格式
    const options =
      groupList?.map((group: AccountGroupData) => ({
        label: group.name,
        value: group.id,
      })) || [];

    // 刷新数据的方法
    const handleRefresh = useCallback(() => {
      refetch();
      onRefresh?.();
    }, [refetch, onRefresh]);

    // 打开添加分组抽屉
    const handleOpenAddDrawer = useCallback(() => {
      drawerRef.current?.open();
    }, []);

    // 暴露给父组件的方法
    useImperativeHandle(
      ref,
      () => ({
        refresh: handleRefresh,
      }),
      [handleRefresh],
    );

    // 自定义下拉渲染内容
    const popupRender = useCallback(
      (menu: React.ReactNode) => (
        <div className={styles.dropdownContent}>
          {menu}
          {showAddButton && (
            <div className={styles.addButton}>
              <Button type="text" icon={<PlusOutlined />} onClick={handleOpenAddDrawer}>
                {addButtonText}
              </Button>
            </div>
          )}
        </div>
      ),
      [showAddButton, addButtonText, handleOpenAddDrawer],
    );

    return (
      <>
        <Select
          {...selectProps}
          options={options}
          loading={isLoading}
          popupRender={popupRender}
          placeholder="请选择账号分组"
        />
        <AccountGroupEditDrawer ref={drawerRef} onSuccess={handleRefresh} />
      </>
    );
  },
);

AccountGroupSelect.displayName = 'AccountGroupSelect';

export default AccountGroupSelect;
