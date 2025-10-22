import type { SelectProps } from 'antd';

/**
 * 任务选择组件 Props
 */
export type JobSelectProps = Omit<SelectProps, 'options'> & {
  /**
   * 是否显示任务状态
   */
  readonly showStatus?: boolean;
};
