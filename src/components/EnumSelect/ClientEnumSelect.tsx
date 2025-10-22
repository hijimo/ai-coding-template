// @ts-nocheck

import React, { useMemo } from 'react';
import { Checkbox, Radio, Select } from 'antd';
import type { CheckboxGroupProps } from 'antd/es/checkbox';
import type { RadioGroupProps } from 'antd/es/radio';
import type { SelectProps } from 'antd/es/select';
import _map from 'lodash-es/map';
import _sortBy from 'lodash-es/sortBy';

type EnumDescData = Record<string, unknown>;
type ClientEnumSelectBaseProps = {
  data?: EnumDescData;
};

export type ClientEnumSelectProps = ClientEnumSelectBaseProps & SelectProps;
export type ClientEnumCheckGroupProps = ClientEnumSelectBaseProps & CheckboxGroupProps;
export type ClientEnumRadioGroupProps = ClientEnumSelectBaseProps & RadioGroupProps;

// 若是纯数字文本，返回数字
const formatValue = (v: string) => {
  if (Number.isNaN(Number(v))) {
    return v;
  }
  return parseInt(v, 10);
};

const getFinalData = (data?: EnumDescData) => {
  return _sortBy(
    _map(data, (val, key) => ({
      label: val.text,
      key,
      order: val?.order,
    })),
    'order',
  );
};

export const ClientEnumRadioGroup: React.FC<ClientEnumRadioGroupProps> = ({ data, ...props }) => {
  return (
    <Radio.Group {...props}>
      {_map(getFinalData(data), (v) => (
        <Radio value={formatValue(v.key)} key={v.key}>
          {v.label}
        </Radio>
      ))}
    </Radio.Group>
  );
};

export const ClientEnumCheckGroup: React.FC<ClientEnumCheckGroupProps> = ({ data, ...props }) => {
  const options = useMemo(() => {
    return _map(getFinalData(data), (v) => ({ label: v.label, value: formatValue(v.key) }));
  }, [data]);

  return <Checkbox.Group {...props} options={options} />;
};
export const ClientEnumSelect: React.FC<ClientEnumSelectProps> = ({ data, ...props }) => {
  const options = useMemo(() => {
    return _map(getFinalData(data), (v) => ({ label: v.label, value: formatValue(v.key) }));
  }, [data]);

  return <Select placeholder="请选择" {...props} options={options} />;
};

export default React.memo(ClientEnumRadioGroup);
