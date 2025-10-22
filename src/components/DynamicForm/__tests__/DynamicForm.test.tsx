import React from 'react';
import { render, screen } from '@testing-library/react';
import { PluginFieldDataTypeEnum } from '@/enums';
import type { DynamicFormField } from '@/types';
import DynamicForm from '../index';

// Mock 子组件
jest.mock('../components/TimePicker', () => {
  return function MockTimePicker() {
    return <div data-testid="time-picker">TimePicker</div>;
  };
});

jest.mock('../components/TagInput', () => {
  return function MockTagInput() {
    return <div data-testid="tag-input">TagInput</div>;
  };
});

jest.mock('../components/SourceDataSelect', () => {
  return function MockSourceDataSelect() {
    return <div data-testid="source-data-select">SourceDataSelect</div>;
  };
});

describe('DynamicForm', () => {
  const mockJsonData: Record<string, DynamicFormField> = {
    username: {
      ____name: 'username',
      label: '用户名',
      type: PluginFieldDataTypeEnum.String,
      required: true,
      placeholder: '请输入用户名',
    },
    email: {
      ____name: 'email',
      label: '邮箱',
      type: PluginFieldDataTypeEnum.String,
      required: false,
      placeholder: '请输入邮箱',
    },
    age: {
      ____name: 'age',
      label: '年龄',
      type: PluginFieldDataTypeEnum.Number,
      required: true,
      placeholder: '请输入年龄',
    },
  };

  it('应该正确渲染表单', () => {
    render(<DynamicForm jsonData={mockJsonData} />);

    expect(screen.getByText('用户名')).toBeInTheDocument();
    expect(screen.getByText('邮箱')).toBeInTheDocument();
    expect(screen.getByText('年龄')).toBeInTheDocument();
  });

  it('应该显示提示信息', () => {
    const hint = '这是一个测试提示';
    render(<DynamicForm jsonData={mockJsonData} hint={hint} />);

    expect(screen.getByText(hint)).toBeInTheDocument();
  });

  it('应该按必填字段排序', () => {
    render(<DynamicForm jsonData={mockJsonData} />);

    const labels = screen.getAllByText(/用户名|邮箱|年龄/);
    // 必填字段（用户名、年龄）应该在非必填字段（邮箱）之前
    expect(labels[0]).toHaveTextContent('用户名');
    expect(labels[1]).toHaveTextContent('年龄');
    expect(labels[2]).toHaveTextContent('邮箱');
  });

  it('应该渲染不同类型的表单控件', () => {
    const jsonDataWithDifferentTypes: Record<string, DynamicFormField> = {
      time: {
        ____name: 'time',
        label: '时间',
        type: PluginFieldDataTypeEnum.Time,
        required: false,
      },
      tags: {
        ____name: 'tags',
        label: '标签',
        type: PluginFieldDataTypeEnum.TagInput,
        required: false,
      },
      date: {
        ____name: 'date',
        label: '日期',
        type: PluginFieldDataTypeEnum.Date,
        required: false,
      },
    };

    render(<DynamicForm jsonData={jsonDataWithDifferentTypes} />);

    expect(screen.getByTestId('time-picker')).toBeInTheDocument();
    expect(screen.getByTestId('tag-input')).toBeInTheDocument();
    expect(screen.getByTestId('source-data-select')).toBeInTheDocument();
  });

  it('应该处理空数据', () => {
    render(<DynamicForm jsonData={{}} />);

    // 应该不会崩溃，只是不显示任何表单项
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('应该处理未定义的数据', () => {
    render(<DynamicForm />);

    // 应该不会崩溃
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });
});
