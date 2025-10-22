// @ts-nocheck

import type { Meta, StoryObj } from '@storybook/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AccountTreeSelect from './AccountTreeSelect';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const meta: Meta<typeof AccountTreeSelect> = {
  title: 'Components/Dataselect/AccountTreeSelect',
  component: AccountTreeSelect,
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <div style={{ width: 400, padding: 20 }}>
          <Story />
        </div>
      </QueryClientProvider>
    ),
  ],
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 基础用法
 */
export const Default: Story = {
  args: {
    placeholder: '请选择账号',
  },
};

/**
 * 多选模式
 */
export const Multiple: Story = {
  args: {
    multiple: true,
    placeholder: '请选择多个账号',
    maxTagCount: 'responsive',
  },
};

/**
 * 禁用状态
 */
export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: '禁用状态',
  },
};

/**
 * 自定义样式
 */
export const CustomStyle: Story = {
  args: {
    placeholder: '自定义样式',
    style: { width: 300 },
    dropdownStyle: { maxHeight: 400, overflow: 'auto' },
  },
};

/**
 * 带回调函数
 */
export const WithCallbacks: Story = {
  args: {
    placeholder: '带回调函数',
    onChange: (value, label, extra) => {
      console.log('选择变化:', { value, label, extra });
    },
    onSelect: (value, node) => {
      console.log('选择节点:', { value, node });
    },
    onError: (error) => {
      console.error('组件错误:', error);
    },
  },
};
