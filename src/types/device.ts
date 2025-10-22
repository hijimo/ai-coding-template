import type { ReponseSearchInfo, SearchInfoRecord } from '@/types/common';

/**
 * 设备相关类型定义
 */

/**
 * 设备信息
 */
export type Device = {
  /** 公司ID */
  coId: number;
  os?: string;
  /** 设备ID */
  deviceId: string;
  /** 设备名称 */
  deviceName: string;
  /** 显示名称 */
  displayName: string | null;
  /** 是否在线 */
  isOnline: boolean;
  /** 最后在线时间 */
  lastOnlineTime: string;
  /** 最后使用用户ID */
  lastUId: number;
  /** 最后使用用户名 */
  lastUName: string;
};

/**
 * 设备列表响应
 */
export type DeviceListResponse = {
  /** 设备列表 */
  list: Device[];
  /** 分页信息 */
  page_info: ReponseSearchInfo | null;
};

export type DeviceListParams = {
  search_info: SearchInfoRecord;
  deviceName?: string;
};
