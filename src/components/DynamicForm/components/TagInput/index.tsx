import React from 'react';
import type { SelectProps } from 'antd';
import { Select } from 'antd';

type TagInputProps = Omit<
  SelectProps,
  'options' | 'loading' | 'filterOption' | 'onSearch' | 'notFoundContent' | 'onClear'
>;

const TagInput: React.FC<TagInputProps> = ({ ...otherProps }) => {
  return (
    <Select
      showSearch
      allowClear
      style={{ width: '100%' }}
      {...otherProps}
      placeholder="输入后按回车键，可输入多个"
      filterOption={false}
      mode="tags"
      tokenSeparators={[',']}
    />
  );
};

TagInput.displayName = 'TagInput';

export default React.memo(TagInput);
