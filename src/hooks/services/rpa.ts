import { useMutation } from '@tanstack/react-query';
import { getPluginDetail } from '@/services/rpa';

/**
 * RPA 相关 Hooks
 */

/**
 * 获取机器人插件详情
 */
export const useGetRpaDetail = () => {
  return useMutation({
    mutationFn: (id: string) => getPluginDetail(id),
  });
};
