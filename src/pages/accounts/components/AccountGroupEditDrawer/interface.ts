import type { DrawerProps } from 'antd';

/**
 * 账号分组Drawer组件接口
 */
export type AccountGroupDrawerProps = Omit<DrawerProps, 'open' | 'title' | 'confirmLoading'> & {
  /**
   * 保存成功回调
   */
  onSuccess?: () => void;
};

/**
 * 账号分组Drawer组件引用方法
 */
export type AccountGroupDrawerRef = {
  /**
   * 打开Drawer
   * @param group 分组信息，用于编辑模式
   */
  open: (group?: { id?: number; name?: string }) => void;
  /**
   * 关闭Drawer
   */
  hide: () => void;
};

/**
 * 表单数据
 */
export type AccountGroupFormData = {
  /**
   * 分组名称
   */
  name: string;
  /**
   * 备注
   */
  remark?: string;
};
