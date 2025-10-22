export enum RPAType {
  PYTHON = 'python',
  NODE = 'node',
  PERSISTENT = 'persistent',
}

export enum RPACreationTypeEnum {
  /**
   * 组装
   */
  ASSEMBLE = 1,
  /**
   * 上传
   */
  UPLOAD = 0,
}
/**
 * 机器人权限 0免费 1市场 2 定制 3 系统
 */
export enum RPAAuthEnum {
  FREE = 0,
  MARKET,
  CUSTOM,
  SYSTEM,
}
export const RPAAuthDesc = {
  [RPAAuthEnum.FREE]: { text: '免费' },
  [RPAAuthEnum.MARKET]: { text: '市场' },
  [RPAAuthEnum.CUSTOM]: { text: '定制' },
  [RPAAuthEnum.SYSTEM]: { text: '系统' },
};
export enum RPATaskStatus {
  // 等待中
  WATTING = 0,
  // 失败
  ERROR = 1,
  // 成功
  SUCCESS = 2,
  // 运行中
  PROCESSING = 3,
  // 重试后成功
  RetrySuccess = 4,
  // 重试后失败
  RetryError = 5,
  // 重试中
  RetryProcessing = 6,
  // 未启动
  DORMANT = 7,
}

export const RPA_TASK_STATUS_DESC = {
  [RPATaskStatus.WATTING]: { text: '排队中', status: 'default' },
  [RPATaskStatus.ERROR]: { text: '失败', status: 'error' },
  [RPATaskStatus.SUCCESS]: { text: '成功', status: 'success' },
  [RPATaskStatus.PROCESSING]: { text: '运行中', status: 'processing' },
  [RPATaskStatus.RetrySuccess]: { text: '重试后成功', status: 'success' },
  [RPATaskStatus.RetryError]: { text: '重试后失败', status: 'error' },
  [RPATaskStatus.RetryProcessing]: { text: '重试中', status: 'processing' },
  [RPATaskStatus.DORMANT]: { text: '未启动', status: 'dormant' },
};
export enum PluginFieldDataTypeEnum {
  Date = 'date',
  DateRange = 'dateRange',
  DateMonth = 'dateMonth',
  MonthRange = 'monthRange',
  Time = 'time',
  FullTIme = 'fullTime',
  Directory = 'directory',
  FileSelect = 'fileSelect',
  Number = 'number',
  Select = 'select',
  String = 'string',
  Tree = 'tree',
  TagInput = 'tagInput',
}

export const PluginFieldDataTypeDesc = {
  [PluginFieldDataTypeEnum.Date]: { text: '日期' },
  [PluginFieldDataTypeEnum.DateMonth]: { text: '月份选择' },
  [PluginFieldDataTypeEnum.DateRange]: { text: '日期范围' },
  [PluginFieldDataTypeEnum.MonthRange]: { text: '月份范围' },
  [PluginFieldDataTypeEnum.Directory]: { text: '目录选择' },
  [PluginFieldDataTypeEnum.FileSelect]: { text: '文件选择' },
  [PluginFieldDataTypeEnum.Number]: { text: '数字' },
  [PluginFieldDataTypeEnum.Select]: { text: '下拉选择' },
  [PluginFieldDataTypeEnum.String]: { text: '字符串' },
  [PluginFieldDataTypeEnum.TagInput]: { text: '标签输入器' },
  [PluginFieldDataTypeEnum.Tree]: { text: '树选择' },
  [PluginFieldDataTypeEnum.Time]: { text: '时间' },
  [PluginFieldDataTypeEnum.FullTIme]: { text: '时间(含秒)' },
};
