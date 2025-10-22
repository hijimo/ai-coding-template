import type { SelectProps } from 'antd';

export type AccountGroupSelectProps = Omit<SelectProps, 'options' | 'loading'> & {
  /**
   * 是否显示添加分组按钮
   * @default true
   */
  showAddButton?: boolean;
  /**
   * 添加分组按钮文本
   * @default '添加分组'
   */
  addButtonText?: string;
  /**
   * 分组数据刷新回调
   */
  onRefresh?: () => void;
};

export type AccountGroupSelectRef = {
  /**
   * 刷新分组数据
   */
  refresh: () => void;
};
