import type { SelectProps } from 'antd';

/**
 * 设备选择组件 Props
 */
export type DeviceSelectProps = Omit<SelectProps, 'options'> & {
  /**
   * 是否显示设备状态
   */
  readonly showStatus?: boolean;
};
