import type { CardProps } from 'antd';
import type { Device } from '@/types/device';

/**
 * 设备卡片组件 Props
 */
export type DeviceCardProps = CardProps & {
  /** 设备数据 */
  data: Device;
};
