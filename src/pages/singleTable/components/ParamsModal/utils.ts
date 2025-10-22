import type { DynamicFormField } from '@/types';

/**
 * 账号对象接口
 */
type AccountObject = {
  account_id: string;
};

/**
 * 序列化表单值 - 将账号字符串数组转换为账号对象数组
 * @param values 表单值
 * @param jsonData 动态表单配置数据
 * @returns 序列化后的值
 */
export function serializeFormValues(
  values: Record<string, unknown>,
  jsonData?: Record<string, DynamicFormField>,
): Record<string, unknown> {
  if (!jsonData) {
    return values;
  }

  const serializedValues = { ...values };

  // 遍历表单值
  Object.keys(values).forEach((key) => {
    const fieldConfig = jsonData[key];
    const value = values[key];

    // 检查是否为密码数据源字段
    if (fieldConfig?.dataSource === 'password' && value !== undefined && value !== null) {
      if (fieldConfig.multiple === false) {
        // 单选模式：将字符串转换为包含单个账号对象的数组
        if (typeof value === 'string') {
          serializedValues[key] = [{ account_id: value }];
        }
      } else if (Array.isArray(value)) {
        // 多选模式：将字符串数组转换为账号对象数组
        serializedValues[key] = value.map((accountId: string) => ({
          account_id: accountId,
        }));
      }
    }
  });

  return serializedValues;
}

/**
 * 反序列化表单值 - 将账号对象数组转换为账号字符串数组
 * @param values 表单值
 * @param jsonData 动态表单配置数据
 * @param accountIds account_id 数组
 * @returns 反序列化后的值
 */
export function deserializeFormValues(
  values: Record<string, unknown>,
  jsonData?: Record<string, DynamicFormField>,
): Record<string, unknown> {
  if (!jsonData) {
    return values;
  }

  const deserializedValues = { ...values };

  // 遍历表单值
  Object.keys(values).forEach((key) => {
    const fieldConfig = jsonData[key];
    const value = values[key];

    // 检查是否为密码数据源字段
    if (fieldConfig?.dataSource === 'password' && value !== undefined && value !== null) {
      if (Array.isArray(value)) {
        // 将账号对象数组转换为字符串数组
        const extractedAccountIds = value
          .filter(
            (item): item is AccountObject =>
              typeof item === 'object' && item !== null && 'account_id' in item,
          )
          .map((item) => item.account_id);

        if (fieldConfig.multiple === false) {
          // 单选模式：返回第一个账号ID字符串
          deserializedValues[key] = extractedAccountIds[0] || '';
        } else {
          // 多选模式：返回账号ID字符串数组
          deserializedValues[key] = extractedAccountIds;
        }
      }
    }
  });

  return deserializedValues;
}
