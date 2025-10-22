import React, { useRef } from 'react';
import { Button, Space } from 'antd';
import { AccountTreeSelect } from './AccountTreeSelect';
import type { AccountTreeSelectRef } from './interface';

/**
 * AccountTreeSelect 使用示例
 */
export const AccountTreeSelectExample: React.FC = () => {
  const accountTreeSelectRef = useRef<AccountTreeSelectRef>(null);

  // 示例：获取选中账号的 account_id 列表
  const handleGetAccountIds = () => {
    if (accountTreeSelectRef.current) {
      // 假设我们有一些选中的 ID
      const selectedIds = [1, 2, 3]; // 这里应该是实际选中的 ID
      const accountIds = accountTreeSelectRef.current.getAccountIdListByIds(selectedIds);
      console.log('获取到的 account_id 列表:', accountIds);
    }
  };

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <AccountTreeSelect
        ref={accountTreeSelectRef}
        multiple
        placeholder="请选择账号"
        style={{ width: 300 }}
        onChange={(value) => {
          console.log('选中的值:', value);
        }}
      />

      <Button type="primary" onClick={handleGetAccountIds}>
        获取选中账号的 account_id 列表
      </Button>
    </Space>
  );
};
