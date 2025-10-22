import React from 'react';
import { Button, Space } from 'antd';

export type TagGroupOption = {
  label: string;
  value: number;
  image?: string;
};

export type TagGroupProps = {
  options: TagGroupOption[];
  value?: number | number[];
  onChange?: (value: number | number[]) => void;
  cmp?: 'Radio' | 'Checkbox';
  type?: 'default' | 'image' | 'image-text';
  multiple?: boolean;
};

const TagGroup: React.FC<TagGroupProps> = ({
  options,
  value,
  onChange,
  cmp = 'Radio',
  type = 'default',
  multiple = false,
}) => {
  const isMultiple = cmp === 'Checkbox' || multiple;
  const currentValue = Array.isArray(value) ? value : [value].filter(Boolean);

  const handleClick = (optionValue: number): void => {
    if (!onChange) return;

    if (isMultiple) {
      const newValue = currentValue.includes(optionValue)
        ? currentValue.filter((v) => v !== optionValue)
        : [...currentValue, optionValue];
      onChange(newValue.filter((v): v is number => v !== undefined));
    } else {
      onChange(optionValue);
    }
  };

  const isSelected = (optionValue: number): boolean => {
    return currentValue.includes(optionValue);
  };

  const renderOption = (option: TagGroupOption): React.ReactNode => {
    if (type === 'image' && option.image) {
      return (
        <div className="flex items-center justify-center p-2">
          <img src={option.image} alt={option.label} className="w-8 h-8 object-contain" />
        </div>
      );
    }

    if (type === 'image-text' && option.image) {
      return (
        <div className="flex flex-col items-center p-2 text-center">
          <div className="mb-1">
            <img src={option.image} alt={option.label} className="w-8 h-8 object-contain" />
          </div>
          <div className="text-xs">{option.label}</div>
        </div>
      );
    }

    return (
      <div className="flex items-center px-3 py-1">
        {/* {selected && <CheckOutlined className="text-blue-500 text-xs mr-1" />} */}
        <span className="text-sm">{option.label}</span>
      </div>
    );
  };

  return (
    <Space wrap>
      {options.map((option) => {
        const selected = isSelected(option.value);
        return (
          <Button
            key={option.value}
            type={selected ? 'primary' : 'default'}
            onClick={() => handleClick(option.value)}
            className={`
              border rounded-md transition-all duration-200
              ${
                selected
                  ? 'border-blue-500 bg-blue-50 text-blue-600'
                  : 'border-gray-300 hover:border-blue-500'
              }
            `}
          >
            {renderOption(option)}
          </Button>
        );
      })}
    </Space>
  );
};

export default TagGroup;
