import { useQuery } from '@tanstack/react-query';
import { getDeviceList } from '@/services/device';
import type { PaginationParams } from '@/types/common';

/**
 * 设备列表查询参数
 */
export type DeviceListParams = PaginationParams & {
  /** 设备名称 */
  deviceName?: string;
  deviceId?: string;
  /** 设备类别 */
  category?: string | number;
  /** 最后使用者 */
  author?: string;
  /** 设备状态 */
  status?: string;
};

/**
 * 设备列表查询 Hook
 * @param params 查询参数
 * @returns 查询结果
 */
export const useDeviceList = (params: DeviceListParams) => {
  return useQuery({
    queryKey: ['deviceList', params],
    queryFn: async () => {
      const { pageNo, pageSize, ...otherParams } = params;

      // 构造请求参数，符合 PageRequestParams 格式
      const requestParams = {
        data: {
          search_info: {
            page_info: {
              page: pageNo,
              page_size: pageSize,
            },
          },
          // 将筛选参数添加到data中
          ...otherParams,
        },
      };

      const response = await getDeviceList(requestParams);
      return response.result;
    },

    // 启用缓存，5秒内不重新请求
    staleTime: 5 * 1000,
    // 缓存时间30分钟
    gcTime: 30 * 60 * 1000,
  });
};
