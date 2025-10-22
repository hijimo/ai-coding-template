import type { PluginFieldDataTypeEnum } from '@/enums';

/**
 * 动态表单字段
 */
export type DynamicFormField = {
  /**
   * 字段名称
   */
  ____name?: string;

  /**
   * 是否多选
   */
  multiple?: boolean;
  /**
   * 数据源
   */
  dataSource?: 'password' & string;
  /**
   * 初始值
   */
  initialValue?: string;
  /**
   * 标签
   */
  label: string;
  /**
   * 顺序
   */
  order?: string;
  /**
   * 占位符
   */
  placeholder?: string;
  /**
   * 是否必填
   */
  required: boolean;
  /**
   * 字段类型
   */
  type: PluginFieldDataTypeEnum;
  /**
   * 对象显示字段
   */
  textField?: string;
  /**
   * 对象值字段
   */
  valueField?: string;
};
