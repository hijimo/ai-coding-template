import React from 'react';
import { Form, Input, InputNumber, type FormItemProps } from 'antd';
import { AccountTreeSelect } from '@/components/DataSelect/AccountTreeSelect';
import { DATE_FORMAT_TIME, DATE_FORMAT_TIME_MINUTES } from '@/variables';
import { PluginFieldDataTypeEnum } from '@/enums';
import type { DynamicFormField } from '@/types';
import SourceDataSelect from '../SourceDataSelect';
import TagInput from '../TagInput';
import TimePicker from '../TimePicker';

export type DynamicFormItemProps = FormItemProps & {
  data: DynamicFormField;
};

/**
 * 动态表单项组件
 * 根据字段类型渲染不同的表单控件
 */
const DynamicFormItem: React.FC<DynamicFormItemProps> = ({ data, ...formItemProps }) => {
  const { type, dataSource, placeholder, multiple } = data;

  // 根据类型渲染对应的组件
  const renderFormControl = () => {
    if (type === PluginFieldDataTypeEnum.FullTIme) {
      return <TimePicker format={DATE_FORMAT_TIME} />;
    }

    if (type === PluginFieldDataTypeEnum.Time) {
      return <TimePicker format={DATE_FORMAT_TIME_MINUTES} />;
    }

    if (type === PluginFieldDataTypeEnum.Date) {
      return <SourceDataSelect dataSource="date" />;
    }

    if (type === PluginFieldDataTypeEnum.DateMonth) {
      return <SourceDataSelect dataSource="dateMonth" />;
    }

    if (type === PluginFieldDataTypeEnum.DateRange) {
      return <SourceDataSelect dataSource="dateRange" />;
    }

    if (type === PluginFieldDataTypeEnum.MonthRange) {
      return <SourceDataSelect dataSource="monthRange" />;
    }

    if (type === PluginFieldDataTypeEnum.Tree && dataSource === 'password') {
      // TODO: 实现 AccountTreeSelect 组件
      return (
        <AccountTreeSelect
          placeholder="请选择运行账号"
          multiple={multiple}
          disabled={formItemProps.name === 'account'}
        />
      );
    }

    if (type === PluginFieldDataTypeEnum.TagInput) {
      return <TagInput placeholder={placeholder} />;
    }

    if (type === PluginFieldDataTypeEnum.Select) {
      return <SourceDataSelect dataSource={dataSource as string} multiple={!!multiple} />;
    }

    if (type === PluginFieldDataTypeEnum.Directory) {
      return <Input placeholder={placeholder || '请选择目录'} />;
    }

    if (type === PluginFieldDataTypeEnum.FileSelect) {
      return <Input placeholder={placeholder || '请选择文件'} />;
    }

    if (type === PluginFieldDataTypeEnum.Number) {
      return <InputNumber style={{ width: '100%' }} placeholder={placeholder} />;
    }

    // 默认返回 Input
    return <Input placeholder={placeholder} />;
  };

  return <Form.Item {...formItemProps}>{renderFormControl()}</Form.Item>;
};

export default DynamicFormItem;
