import { useMutation, useQueryClient, type UseMutateAsyncFunction } from '@tanstack/react-query';
import { message } from 'antd';
import { saveAccountGroupInfo } from '@/services/account';
import type { ResponseData } from '@/types';

/**
 * 账户分组保存参数
 */
export type SaveAccountGroupParams = {
  readonly name: string;
  readonly remark?: string;
  readonly id?: number;
};

/**
 * 账户分组保存 Hook
 * 使用 react-query 处理账户分组的创建和更新
 */
export const useAccountGroupMutation = (): {
  saveAccountGroup: (params: SaveAccountGroupParams) => void;
  saveAccountGroupAsync: UseMutateAsyncFunction<
    ResponseData,
    Error,
    SaveAccountGroupParams,
    unknown
  >;
} => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (params: SaveAccountGroupParams) => {
      const response = await saveAccountGroupInfo(params);

      if (response.code !== 0) {
        throw new Error(response.message || '操作失败');
      }

      return response;
    },
    onSuccess: (_, variables) => {
      const isEdit = Boolean(variables.id);
      message.success(isEdit ? '分组更新成功' : '分组创建成功');

      // 使相关查询失效，触发重新获取
      queryClient.invalidateQueries({
        queryKey: ['accountGroups'],
      });
    },
    onError: (error: Error) => {
      console.error('保存分组失败:', error);
      message.error(error?.message || '操作失败，请重试');
    },
  });

  return {
    ...mutation,
    saveAccountGroup: mutation.mutate,
    saveAccountGroupAsync: mutation.mutateAsync,
  } as const;
};
