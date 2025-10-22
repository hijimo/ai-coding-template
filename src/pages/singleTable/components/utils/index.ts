import type { Job, JobFormData, JobPostData } from '@/types';

/**
 * 将接口返回的数据序列化成表单数据
 * @param job
 * @returns
 */
export const formatJobToJobFormData = (job: Job): JobFormData => {
  const { accountList, args, cronFields, deviceId, robotId, type, taskName, ...others } = job;

  const cronFieldsObj = JSON.parse(cronFields);
  return {
    /**
     * 任务名称， 在列表里是taskName，实际提交还是remark
     */
    remark: taskName,
    _hours: cronFieldsObj.Hours,
    _minutes: cronFieldsObj.Minutes,
    _weekly: cronFieldsObj.Weekly,
    _days: cronFieldsObj.Days,
    _period: type,
    args: JSON.parse(args),
    accountIds: accountList?.map((it) => it.id),
    deviceId,
    robotId,
    ...others,
  };
};

export const formatFormDataToPostData = (data: JobFormData): JobPostData => {
  const { _hours, _minutes, _period, _days, _weekly, ...otherValues } = data;

  return {
    ...otherValues,
    // robot_id,
    type: _period,
    cronFields: JSON.stringify({
      Hours: _hours,
      Minutes: _minutes,
      Weekly: _weekly,
      Days: _days,
    }),
    // args: JSON.stringify(args),
  };
};
