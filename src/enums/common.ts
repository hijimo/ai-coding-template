export enum BooleanEnum {
  FALSE = 0,
  TRUE,
}
// 默认状态
export const BooleanDesc = {
  [BooleanEnum.FALSE]: { text: '否', status: 'Error' },
  [BooleanEnum.TRUE]: { text: '是', status: 'Success' },
};
export enum NormalStatusEnum {
  ABNORMAL = 0,
  NORMAL,
}
export const NormalStatusDesc = {
  [NormalStatusEnum.ABNORMAL]: { text: '异常', status: 'Error' },
  [NormalStatusEnum.NORMAL]: { text: '正常', status: 'Success' },
};

export enum SexEnum {
  MALE = 1,
  FEMALE = 2,
}
export const SexDesc = {
  [SexEnum.MALE]: { text: '男' },
  [SexEnum.FEMALE]: { text: '女' },
};
export enum RaceEnum {
  ASIAN = 1,
  CAUCASIAN = 2,
  BLACK = 3,
}
export const RaceDesc = {
  [RaceEnum.ASIAN]: { text: '黄种人' },
  [RaceEnum.CAUCASIAN]: { text: '白种人' },
  [RaceEnum.BLACK]: { text: '黑种人' },
};
export enum SwitchEnum {
  DISABLED = 0,
  ENABLED,
}
// 禁用状态
export const SwitchDesc = {
  [SwitchEnum.DISABLED]: { text: '禁用', status: 'Error' },
  [SwitchEnum.ENABLED]: { text: '启用', status: 'Success' },
};
export const SwitchDesc2 = {
  false: { text: '禁用', status: 'Error' },
  true: { text: '启用', status: 'Success' },
};
export const SwitchOptions = [
  {
    label: '禁用',
    status: 'Error',
    value: false,
  },
  { label: '启用', status: 'Success', value: true },
];

export enum DataSourceTypeEnum {
  // 日期范围
  DateRange = 'dateRange',
  // 万向台转化周期
  WXTTransformPeriod = 'wxtTransformPeriod',
  // 直通车转化周期
  ZTCTransformPeriod = 'ztcTransformPeriod',
  // 直通车数据内容
  ZTCDataContent = 'ztcDataContent',
  // 日期周期
  DatePeriod = 'datePeriod',
  Password = 'password',
}
export const DataSourceTypeDesc = {
  [DataSourceTypeEnum.DateRange]: { text: '日期范围' },
  [DataSourceTypeEnum.WXTTransformPeriod]: { text: '万向台转化周期' },
  [DataSourceTypeEnum.ZTCTransformPeriod]: { text: '直通车转化周期' },
  [DataSourceTypeEnum.ZTCDataContent]: { text: '直通车数据内容' },
  [DataSourceTypeEnum.DatePeriod]: { text: '日期周期' },
  [DataSourceTypeEnum.Password]: { text: '账号密码' },
};

export enum InvoiceTypeEnum {
  PERSON = 1,
  COMPANY = 2,
}

export const InvoiceTypeOptions = [
  { label: '个人', value: InvoiceTypeEnum.PERSON },
  { label: '企业', value: InvoiceTypeEnum.COMPANY },
];

export enum InvoiceReceiptTypeEnum {
  NORMAL = 1,
  PROFESSION = 2,
}

export const InvoiceReceiptTypeOptions = [
  {
    label: '[电子]增值税普通发票',
    value: InvoiceReceiptTypeEnum.NORMAL,
  },
  {
    label: '[电子]增值税专用发票',
    value: InvoiceReceiptTypeEnum.PROFESSION,
  },
];

export enum OnlineStatusEnum {
  ONLINE = 'online',
  OFFLINE = 'offline',
}

export const OnlineStatusDesc = {
  [OnlineStatusEnum.ONLINE]: { text: '在线', status: 'Success' },
  [OnlineStatusEnum.OFFLINE]: { text: '离线', status: 'Error' },
};

export const statusOptions = [
  { value: '', label: '全部状态' },
  { value: OnlineStatusEnum.ONLINE, label: '在线' },
  { value: OnlineStatusEnum.OFFLINE, label: '离线' },
];
