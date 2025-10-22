// @ts-nocheck
import React, { useMemo } from 'react';
import type { FormProps } from 'antd';
import { Alert, Form } from 'antd';
import type { DynamicFormField } from '@/types';
import DynamicFormItem from './components/DynamicFormItem';

export type DynamicFormProps = FormProps & {
  /**
   * 提示信息，显示在表单顶部
   */
  hint?: string;
  /**
   * 动态表单字段数据
   */
  jsonData?: Record<string, DynamicFormField>;
};

/**
 * 动态表单组件
 * 基于 Ant Design Form 组件，支持根据 JSON 数据动态生成表单项
 */
const DynamicForm: React.FC<DynamicFormProps> = ({ hint, jsonData, children, ...formProps }) => {
  // 将 jsonData 转换为数组并按 required 排序
  const formFields = useMemo(() => {
    if (!jsonData) return [];

    const fieldsArray = Object.entries(jsonData).map(([key, field]) => ({
      key,
      ...field,
      ____name: field.____name || key, // 使用 ____name 或 key 作为字段名
    }));

    // 按 required 排序，必填项在前
    return fieldsArray.sort((a, b) => {
      if (a.required && !b.required) return -1;
      if (!a.required && b.required) return 1;
      return 0;
    });
  }, [jsonData]);

  return (
    <Form {...formProps}>
      {/* 显示提示信息 */}
      {hint && (
        <Alert
          message={<div dangerouslySetInnerHTML={{ __html: hint }} />}
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
        />
      )}

      {formFields.map((field) => (
        <DynamicFormItem
          key={field.key}
          name={field.____name}
          label={field.label}
          rules={[
            {
              required: field.required,
              message: `请输入${field.label}`,
            },
          ]}
          initialValue={field.initialValue}
          data={field}
        />
      ))}

      {/* 自定义子组件 */}
      {children}
    </Form>
  );
};

DynamicForm.displayName = 'DynamicForm';

export default DynamicForm;
export type { DynamicFormProps };
export { DynamicFormItem };
