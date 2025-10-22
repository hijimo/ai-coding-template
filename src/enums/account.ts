// [Description("本地密码")]
// Local = 1,

// [Description("共享密码")]
// Shared = 2,

// [Description("云托管")]
// Cloud = 3

export enum PasswordPolicy {
  Local = 1,
  Shared = 2,
  // Cloud = 3,
}

export const PasswordPolicyDesc = {
  [PasswordPolicy.Local]: { text: '本机保存', label: '本机保存', value: PasswordPolicy.Local },
  [PasswordPolicy.Shared]: { text: '共享密码', label: '共享密码', value: PasswordPolicy.Shared },
  // [PasswordPolicy.Cloud]: { text: '云托管', label: '云托管', value: PasswordPolicy.Cloud },
};

export enum ShopType {
  Erp = 1,
  Custom = 2,
}

export const ShopTypeDesc = {
  [ShopType.Erp]: { text: 'ERP店铺', label: 'ERP店铺', value: ShopType.Erp },
  [ShopType.Custom]: { text: '自定义店铺', label: '自定义店铺', value: ShopType.Custom },
};

export enum OperationType {
  Create = 1,
  Update = 2,
  Remove = 3,
  ResetPwd = 4,
}

export const OperationTypeDesc = {
  [OperationType.Create]: { text: '创建', label: '创建', value: OperationType.Create },
  [OperationType.Update]: { text: '更新', label: '更新', value: OperationType.Update },
  [OperationType.Remove]: { text: '移除', label: '移除', value: OperationType.Remove },
  [OperationType.ResetPwd]: { text: '重置密码', label: '重置密码', value: OperationType.ResetPwd },
};

export const ShopTypeMenuIdMap = {
  JUSHUITAN: 24, // 聚水潭
  EJINGLING: 25, // E精灵
  KUAIMA: 26, // 快麦
  Taobao: 16, // 淘宝
  Jos: 11, // 京东
  DouYinLife: 12, // 抖音
  Xiaohs: 13, // 小红书
  Pinduoduo: 14, // 拼多多
  Aliexpress: 20, // 速卖通
  SHEIN: 21, // SHEIN
  TEMU: 18, // TEMU
  TemuSM: 19, // TEMU半托管
  C2M: 10, // 淘工厂
  Shopee: 22, // 虾皮
  Lazada: 23, // Lazada
  DeWu: 17, // 得物
  TMMarket: 9, // 天猫超市
  Alibaba: 33, // 阿里巴巴
};

export const MenuIdShopTypeMap = {
  16: '淘宝', // 淘宝
  11: '京东', // 京东
  12: '抖音', // 抖音
  13: '小红书', // 小红书
  14: '拼多多', // 拼多多
  20: '速卖通', // 速卖通
  21: 'SHEIN', // SHEIN
  18: 'TEMU', // TEMU
  19: 'TEMU半托管', // TEMU半托管
  10: '淘工厂', // 淘工厂
  22: '虾皮', // 虾皮
  23: 'Lazada', // Lazada
  17: '得物', // 得物
  9: '天猫超市', // 天猫超市
  33: '阿里巴巴', // 阿里巴巴
  24: '聚水潭', // 聚水潭
  26: '快麦', // 快麦
  25: 'E精灵', // E精灵
};

export enum AccountShopType {
  None = 3,
  Single = 1,
  Multiple = 2,
}

export const AccountShopTypeDesc = {
  [AccountShopType.None]: { text: '无店铺', label: '无店铺', value: AccountShopType.None },
  [AccountShopType.Single]: { text: '单店铺', label: '单店铺', value: AccountShopType.Single },
  [AccountShopType.Multiple]: { text: '多店铺', label: '多店铺', value: AccountShopType.Multiple },
};
