import { WeeklyEnumDesc, type WeeklyEnum } from '@/enums';

export const getWeeklyText = (weekly: WeeklyEnum[]) => {
  if (weekly && weekly.length > 0) {
    return weekly.map((it: WeeklyEnum) => WeeklyEnumDesc[it]).join('、');
  }
  return '';
};

export const getTipsText = ({
  period,
  minutes,
  weekly,
  hours,
  days,
}: {
  period: number;
  minutes: number;
  weekly: number[];
  hours: number;
  days: number[];
}) => {
  const weeklyText = getWeeklyText(weekly);
  switch (period) {
    case 1:
      return `每间隔${minutes || ''}分钟执行`;
    case 2:
      return `每间隔${hours || ''}个小时，在第${minutes ?? ''}分钟执行`;
    case 3:
      return `在每天的${hours || ''}时${minutes ?? ''}分执行`;
    case 4:
      return `在每${weeklyText || '天'}的${hours}时${minutes ?? ''}分执行`;
    case 5:
      return `在每个月${(days || []).join('、')}的${hours}时${minutes ?? ''}分执行`;
    default:
      return '';
  }
};
