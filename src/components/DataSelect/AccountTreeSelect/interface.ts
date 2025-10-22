import type { TreeSelectProps } from 'antd';
import type { AccountDetailData } from '@/types/account';

/**
 * 树节点数据类型
 */
export type TreeNodeData = {
  /** 节点标签 */
  label: string;
  /** 节点值 */
  value: string | number;
  /** 是否可选择 */
  selectable?: boolean;
  /** 子节点 */
  children?: TreeNodeData[];
  /** 原始账号数据 */
  rawData?: AccountDetailData;
};

/**
 * 账号树选择组件属性
 */
export type AccountTreeSelectProps = Omit<TreeSelectProps, 'treeData' | 'fieldNames'> & {
  /** 是否显示加载状态 */
  loading?: boolean;
  valueKey?: keyof AccountDetailData;
  /** 错误回调 */
  onError?: (error: Error) => void;
};

/**
 * 账号树选择组件暴露的方法
 */
export type AccountTreeSelectRef = {
  /** 根据 ID 列表获取对应的 account_id 列表 */
  getAccountIdListByIds: (ids: number[]) => string[];
};
