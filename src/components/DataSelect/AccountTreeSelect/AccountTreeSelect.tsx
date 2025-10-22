import React, { forwardRef, useImperativeHandle, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ConfigProvider, TreeSelect } from 'antd';
import AccountEmpty from '@/components/Empty/AccountEmpty';
import { getAccountList } from '@/services/account';
import type { AccountDetailData } from '@/types/account';
import type { AccountTreeSelectProps, AccountTreeSelectRef, TreeNodeData } from './interface';

/**
 * 账号树选择组件
 * 根据账号分组构建树状结构，支持按分组选择账号
 */
export const AccountTreeSelect = forwardRef<AccountTreeSelectRef, AccountTreeSelectProps>(
  ({ onError, valueKey = 'account_id', ...restProps }, ref) => {
    // 获取账号列表数据
    const {
      data: accountResponse,
      isLoading,
      error,
    } = useQuery({
      queryKey: ['accountList', { pageSize: 999 }],
      queryFn: () =>
        getAccountList({
          search_info: {
            query: [],
            page_info: {
              page: 1,
              page_size: 999,
            },
          },
        }),
      staleTime: 5 * 1000, // 5秒钟缓存
    });

    // 处理错误
    React.useEffect(() => {
      if (error && onError) {
        onError(error as Error);
      }
    }, [error, onError]);

    // 构建树状数据
    const treeData = useMemo(() => {
      if (!accountResponse?.result?.data) {
        return [];
      }

      const accounts = accountResponse.result?.data;

      // 按 group_name 分组
      const groupMap = new Map<string, AccountDetailData[]>();

      accounts.forEach((account) => {
        const groupName = account.group_name || '未分组';
        if (!groupMap.has(groupName)) {
          groupMap.set(groupName, []);
        }
        groupMap.get(groupName)!.push(account);
      });

      // 构建树节点
      const treeNodes: TreeNodeData[] = [];

      groupMap.forEach((groupAccounts, groupName) => {
        const children: TreeNodeData[] = groupAccounts.map((account) => {
          const accountValue = account[valueKey];
          return {
            label: account.shop_name || '',
            value:
              typeof accountValue === 'string' || typeof accountValue === 'number'
                ? accountValue
                : String(accountValue || ''),
            rawData: account,
          };
        });

        treeNodes.push({
          label: `${groupName} (${groupAccounts.length})`,
          value: groupName,
          selectable: false,
          children,
        });
      });

      return treeNodes;
    }, [accountResponse?.result?.data, valueKey]);

    // 暴露给父组件的方法
    useImperativeHandle(
      ref,
      () => ({
        /**
         * 根据 ID 列表获取对应的 account_id 列表
         * @param ids 输入的 ID 列表
         * @returns 对应的 account_id 列表
         */
        getAccountIdListByIds: (ids: number[]): string[] => {
          if (!accountResponse?.result?.data) {
            return [];
          }

          const accounts = accountResponse.result.data;
          const accountIdList: string[] = [];

          // 遍历输入的 ids，查找对应的账号数据
          ids.forEach((id) => {
            const account = accounts.find((acc) => {
              // 根据 valueKey 来匹配
              return acc[valueKey] === id;
            });

            if (account && account.account_id) {
              accountIdList.push(account.account_id);
            }
          });

          return accountIdList;
        },
      }),
      [accountResponse?.result?.data, valueKey],
    );

    // 字段配置
    const fieldNames = useMemo(() => {
      return {
        label: 'label',
        value: 'value',
        children: 'children',
      };
    }, []);

    return (
      <ConfigProvider renderEmpty={AccountEmpty}>
        <TreeSelect
          {...restProps}
          loading={isLoading}
          treeData={treeData}
          fieldNames={fieldNames}
          treeCheckable={restProps.multiple}
          treeNodeFilterProp="label"
          showSearch
          maxTagCount={6}
          placeholder="请选择账号"
          allowClear
          style={{ width: '100%', ...restProps.style }}
        />
      </ConfigProvider>
    );
  },
);
