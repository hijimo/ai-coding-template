import type {
  BooleanEnum,
  RPAAuthEnum,
  RPACreationTypeEnum,
  RPATaskStatus,
  RPAType,
} from '@/enums';
import type { DynamicFormField } from '@/types';

// 机器人插件市场-执行日志记录列表 单条数据类型
export type RPALogItem = {
  id: number;
  co_id: number;
  co_name: string;
  robot_id: string;
  robot_name: string;
  product_name: string | null;
  device_id: string;
  trace_id: string;
  status: number;
  start_time: string;
  end_time: string;
  retry_count: number;
  remark: string;
  creator: number;
  created: string;
  creator_name: string;
  account_count: number;
  account_successful_count: number;
  account_failed_count: number;
  account_executing_count: number;
};

export type RPALogData = {
  /**
   * 机器人名称
   */
  appName: string;
  /**
   * 机器人id
   */
  appId: string;
  /**
   * 是否数据隔离
   */
  is_isolation: BooleanEnum;
  /**
   * 机器人类型
   */
  type: RPAType;
  /**
   * 创建方式 1组装 0上传
   */
  creation_type: RPACreationTypeEnum;
  /**
   * 执行文件路径
   */
  main: string;
  /**
   * 执行所需依赖
   */
  dependencies: string[];
  /**
   * 机器人所需参数
   */
  args: unknown;
  /**
   * logo
   */
  logo: string;
  /**
   * 机器人执行状态
   */
  status: RPATaskStatus;
  /**
   * 备注
   */
  remark: string;
  _id: string;
  /**
   * 如果是重试任务，此字段为原始任务id
   */
  originId?: string;
};
export type RPALogSubData = {
  /**
   * 所属的RPALogId
   */
  pid: string;
  /**
   * rpa_module的id
   */
  moduleId: string;
  /**
   * 状态
   */
  status: RPATaskStatus;
  /**
   * 唯一标识
   */
  key: string;
  remark: string;
  _id: string;
};

export type RPAAuthData = {
  /**
   * 合同状态
   */
  contract_status: number;
  /**
   * 到期时间
   */
  expire_time: string;
  /**
   * id
   */
  id: string;
  is_pay: boolean;
};

export type RPAListResponseData = {
  /**
   * 放大系数
   */
  amplifier: null | number;
  /**
   * 作者
   */
  author: string;
  /**
   * 创建方式 1组装 0上传
   */
  creation_type: RPACreationTypeEnum;
  /**
   * 机器人简介
   */
  desc: string;
  /**
   * 下载次数
   */
  download_count: number;
  /**
   * 机器人是否禁用
   */
  disabled?: boolean;
  hint?: string;
  /**
   * 超时时间，单位秒。
   */
  expiration?: number;
  /**
   * 过期时间
   */
  expire_time: string;
  flow: { definition: { properties: { input: Record<string, DynamicFormField> } } };
  /**
   * 是否隔离
   */
  is_isolation: BooleanEnum;

  /**
   * logourl
   */
  logo_url: string;
  /**
   * 拼音首拼
   */
  name: string;
  /**
   * 中文名
   */
  name_cn: string;
  /**
   * 机器人简介
   */
  plugin_readme: string;
  /**
   * 机器人运行结果
   */
  plugin_result_readme: string;
  /**
   * 包大小
   */
  package_size: string;
  /**
   * 权限
   */
  permission: unknown;
  /**
   * 机器人权限 0免费 1市场 2 定制 3 系统
   */
  plugin_auth: RPAAuthEnum;
  plugin_type: 0;
  /** 评分
   */
  score: number;
  /**
   * 状态_中文
   */
  status: string;
  /**
   * 标签 以逗号分隔
   */
  tags: string;
  /**
   * 版本
   */
  version: string;
  /**
   * 日期
   */
  endDate: string;
  /**
   * 订购状态
   */
  purchaseStatus: number;

  /**
   * id
   */
  _id: string;
  life_period?: 'daemon' | 'temp';
  resource_lock: string[];
};
