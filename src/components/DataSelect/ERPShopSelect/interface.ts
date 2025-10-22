import type { SelectProps } from 'antd';
import type { ERPShopData } from '@/types/account';

/**
 * ERP店铺选择器组件Props
 */
export type ERPShopSelectProps = Omit<SelectProps, 'open'> & {
  /**
   * 数据变化回调
   */
  onDataChange: (data: ERPShopData[]) => void;
  /**
   * 是否支持多选
   * @default true
   */
  multiple?: boolean;
};

/**
 * ERP店铺选择抽屉组件Props
 */
export type ERPShopSelectDrawerProps = {
  /**
   * 是否显示抽屉
   */
  open: boolean;
  /**
   * 关闭抽屉回调
   */
  onClose: () => void;
  /**
   * 提交选择数据回调
   */
  onSubmit: (data: ERPShopData[]) => void;
  /**
   * 已选择的数据
   */
  selectedData?: ERPShopData[];
  /**
   * 所有店铺数据
   */
  allShopsData: ERPShopData[];
  /**
   * 是否支持多选
   * @default true
   */
  multiple?: boolean;
};
