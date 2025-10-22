// @ts-nocheck

import React, { useCallback, useMemo } from 'react';
import type { SelectProps } from 'antd';
import _first from 'lodash-es/first';
import _isObject from 'lodash-es/isObject';
import type { DefaultOptionType } from 'rc-select/lib/Select';
import allData from './dataSource-20230630.json';
import FilterSelect from './FilterSelect';

export type SourceDataSelectProps = Omit<SelectProps, 'loading' | 'options'> & {
  dataSource: string;
  multiple?: boolean;
};

const SourceDataSelect = ({
  dataSource,
  onChange,
  value,
  ...otherProps
}: SourceDataSelectProps) => {
  const data = useMemo(() => {
    return {
      items: allData[dataSource],
    };
  }, [dataSource]);
  const valueField = useMemo(() => {
    return 'id';
  }, []);
  const labelField = useMemo(() => {
    return 'name';
  }, []);

  // 这个组件传出的值永远是 [object] or object
  // 而不是默认的 [id,id] or id
  const handleChange = useCallback(
    (v: unknown, options?: DefaultOptionType | DefaultOptionType[]) => {
      if (!v) return onChange?.(v, options);
      const originOptions = (Array.isArray(v) ? v : [v]).map((id: unknown) => {
        return data?.items?.find((item: unknown) => item[valueField] === id);
      });
      onChange?.(Array.isArray(v) ? originOptions : _first(originOptions), options);
      return null;
    },
    [onChange, data, valueField],
  );

  const options = useMemo(() => {
    return (
      data?.items?.map((item: unknown) => ({
        label: item[labelField],
        value: item[valueField],
      })) ?? []
    );
  }, [data, labelField, valueField]);
  const innerValue = useMemo(() => {
    if (!value || !valueField) return undefined;

    if (Array.isArray(value)) {
      if (value.length === 0) return [];
      return value.map((item) => {
        if (_isObject(item)) {
          return (item as unknown)[valueField];
        }
        return item;
      });
    }

    if (_isObject(value)) {
      return (value as unknown)[valueField];
    }
    return value;
  }, [value, valueField]);

  return (
    <FilterSelect
      placeholder="请选择"
      {...otherProps}
      value={innerValue}
      mode={(otherProps as unknown).multiple ? 'multiple' : undefined}
      onChange={handleChange}
      options={options}
    />
  );
};

SourceDataSelect.displayName = 'SourceDataSelect';

export default React.memo(SourceDataSelect);
