import type { CardProps } from 'antd';
import type { RPAListResponseData } from '@/types/rpa';

/**
 * RPA卡片组件 Props
 */
export type RPACardProps = CardProps & {
  /** RPA数据 */
  data: RPAListResponseData;
  /** 是否可选择 */
  checkable?: boolean;
  /** 是否已选中 */
  checked?: boolean;
  /** 是否禁用 */
  disabled?: boolean;
  /** 选择状态变化回调 */
  onCheckedChange?: (checked: boolean, data: RPAListResponseData) => void;
};
