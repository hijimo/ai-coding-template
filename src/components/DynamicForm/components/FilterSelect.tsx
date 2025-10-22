import type { SelectProps } from 'antd';
import { Select } from 'antd';

const FilterSelect = <T = unknown,>(props: SelectProps<T>) => {
  return (
    <Select
      placeholder="请输入或者选择"
      allowClear
      showSearch
      optionFilterProp="label"
      {...props}
    />
  );
};

FilterSelect.displayName = 'FilterSelect';

export default FilterSelect;
