import dropletRequest from '@/utils/dropletRequest';
import request from '@/utils/request';
import type { ResponseData, ResponsePaginationData2 } from '@/types/common';
import type { Device, DeviceListParams } from '@/types/device';

/**
 * 设备相关 API
 */

/**
 * 获取商家设备列表【支持企业管理员&企业用户双维度】
 * @param params 分页参数
 * @returns 设备列表
 */
export const getDeviceList = (params: {
  data: DeviceListParams;
}): Promise<ResponsePaginationData2<Device>> => {
  // 如果启用了 Mock 模式，返回 Mock 数据
  // if (isMockEnabled()) {
  //   return mockGetDeviceList(params);
  // }

  // 否则调用真实 API
  return request.post('/api/device/list', params);
};

/**
 * 设置设备别名（显示名称）
 * @param params 设备参数
 * @param params.device_id 设备ID
 * @param params.display_name 显示名称
 * @returns Promise
 */
export const postSetDeviceAlias = (params: {
  device_id: string;
  display_name: string;
}): Promise<ResponseData<null>> => {
  return dropletRequest.post('/api/device/set_display_name', {
    data: {
      device_id: params.device_id,
      display_name: params.display_name,
    },
  });
};
