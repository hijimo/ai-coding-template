import { type AccountShopType } from '@/enums';

// 账号分组信息
export type AccountGroupData = {
  id: number;
  name: string;
  remark?: string;
  account_count?: number;
  created_at?: string;
  updated_at?: string;
};
export type MenuNodeData = {
  id: number;
  name: string;
  idx: number;
  level: number;
  child_nodes: MenuNodeData[];
};

export type LoginLogData = {
  /**
   * 登录类型
   */
  login_type: number;
  /**
   * 设备ID
   */
  device_id: string;
  /**
   * 机器人ID
   */
  robot_id: string;
  /**
   * 机器人名称
   */
  robot_name: string;
  /**
   * 创建者ID
   */
  creator: number;
  /**
   * 创建者名称
   */
  creator_name: string;
  /**
   * 创建时间
   */
  created: string;
  /**
   * 备注
   */
  remark: string;
  /**
   * 登录状态
   */
  login_status: number;
};

export type AccountDetailData = {
  /**
   * ID
   */
  id: number;
  /**
   * 账号ID
   */
  account_id: string;
  /**
   * 公司ID
   */
  co_id: number;
  /**
   * 菜单ID
   */
  menu_id: number;
  /**
   * 菜单ID路径
   */
  menu_id_path: number[];
  /**
   * 菜单名称
   */
  menu_name: string;
  /**
   * 菜单图标
   */
  menu_icon: string;
  /**
   * 账号
   */
  account: string;
  /**
   * 手机号
   */
  phone: string;
  /**
   * 店铺ID
   */
  shop_id: string | null;
  /**
   * 店铺名称
   */
  shop_name: string;
  /**
   * 店铺类型
   */
  shop_type: number;
  /**
   * 店铺状态
   */
  shop_status: boolean;
  /**
   * 备注
   */
  remark: string | null;
  /**
   * 分组ID
   */
  group_id: number;
  /**
   * 分组名称
   */
  group_name: string;
  /**
   * 设备ID
   */
  device_id: string;
  /**
   * 策略类型
   */
  policy_type: number;
  /**
   * 最后登录日志
   */
  last_login_log?: LoginLogData;
  account_shop_type?: AccountShopType;
  shop_ids?: number[];
};

// 批量操作类型
export type BatchOperationType = 'verify' | 'resetPassword' | 'updateGroup' | 'delete';

// 批量操作参数
export type BatchOperationParams = {
  type: BatchOperationType;
  ids: number[];
  data?: Record<string, unknown>;
};

/**
 * 操作日志数据类型
 */
export type OperationLogData = {
  /**
   * 日志ID
   */
  id: number;
  /**
   * 公司ID
   */
  co_id: number;
  /**
   * 账号ID
   */
  account_id: string;
  /**
   * 日志类型
   */
  log_type: number;
  /**
   * 操作人ID
   */
  creator: number;
  /**
   * 操作人姓名
   */
  creator_name: string;
  /**
   * 创建时间（格式：YYYY-MM-DD HH:mm:ss.SSS）
   */
  created: string;
  /**
   * 备注
   */
  remark: string;
};

/**
 * ERP 店铺数据类型
 */
export type ERPShopData = {
  /**
   * 店铺是否启用（字符串 "true" 或 "false"）
   */
  enabled: string;
  /**
   * 店铺ID
   */
  shop_id: number;
  /**
   * 店铺名称
   */
  shop_name: string;
  /**
   * 店铺所属平台（如：拼多多）
   */
  shop_site: string;
  /**
   * 店铺类型（如：Pinduoduo）
   */
  shop_type: string;
};

/**
 * 新建账号数据类型
 */
export type AccountCreateData = {
  /**
   * 账号
   */
  account: string;
  /**
   * 密码
   */
  password: string;
  /**
   * 手机号
   */
  phone: string;
  /**
   * 分组ID
   */
  group_id: number;
  /**
   * 备注
   */
  remark: string;
  /**
   * 账号ID（新建时为0）
   */
  id: number;
  /**
   * 平台ID
   */
  menu_id: number;
  /**
   * 店铺ID（可为 null）
   */
  shop_id: number | null;
  /**
   * 店铺名称
   */
  shop_name: string;
  /**
   * 店铺类型
   */
  shop_type: number;
  /**
   * 策略类型
   */
  policy_type: number;
};
