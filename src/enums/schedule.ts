export const DayOptions = [
  ...new Array(31).fill('').map((it, idx) => ({
    label: `${idx + 1}号`,
    value: `${idx + 1}`,
  })),
  {
    label: '月底',
    value: 'L',
  },
];
export enum WeeklyEnum {
  Mon = 1,
  Tues = 2,
  Wed = 3,
  Thur = 4,
  Fri = 5,
  Satu = 6,
  Sun = 0,
}
export const WeeklyEnumDesc = {
  [WeeklyEnum.Mon]: '周一',
  [WeeklyEnum.Tues]: '周二',
  [WeeklyEnum.Wed]: '周三',
  [WeeklyEnum.Thur]: '周四',
  [WeeklyEnum.Fri]: '周五',
  [WeeklyEnum.Satu]: '周六',
  [WeeklyEnum.Sun]: '周日',
};
export const WeeklyOptions = [
  {
    label: '周一',
    value: WeeklyEnum.Mon,
  },
  {
    label: '周二',
    value: WeeklyEnum.Tues,
  },
  {
    label: '周三',
    value: WeeklyEnum.Wed,
  },
  {
    label: '周四',
    value: WeeklyEnum.Thur,
  },
  {
    label: '周五',
    value: WeeklyEnum.Fri,
  },
  {
    label: '周六',
    value: WeeklyEnum.Satu,
  },
  {
    label: '周日',
    value: WeeklyEnum.Sun,
  },
];

export enum SchedulePeriodEnum {
  Minute = 1,
  Hour = 2,
  Day = 3,
  Week = 4,
  Month = 5,
}
export const SchedulePeriodEnumDesc = {
  [SchedulePeriodEnum.Minute]: '每分',
  [SchedulePeriodEnum.Hour]: '每时',
  [SchedulePeriodEnum.Day]: '每天',
  [SchedulePeriodEnum.Week]: '每周',
  [SchedulePeriodEnum.Month]: '每月',
};
export const SchedulePeriodOptions = [
  {
    label: '每分',
    value: SchedulePeriodEnum.Minute,
  },
  {
    label: '每时',
    value: SchedulePeriodEnum.Hour,
  },
  {
    label: '每天',
    value: SchedulePeriodEnum.Day,
  },
  {
    label: '每周',
    value: SchedulePeriodEnum.Week,
  },
  {
    label: '每月',
    value: SchedulePeriodEnum.Month,
  },
];
