// @ts-nocheck

import type { Meta, StoryObj } from '@storybook/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { JobSelect } from './JobSelect';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const meta: Meta<typeof JobSelect> = {
  title: 'Components/DataSelect/JobSelect',
  component: JobSelect,
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <div style={{ width: 400 }}>
          <Story />
        </div>
      </QueryClientProvider>
    ),
  ],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '任务选择组件，基于 Ant Design Select 组件，支持搜索和状态显示。',
      },
    },
  },
  argTypes: {
    showStatus: {
      control: 'boolean',
      description: '是否显示任务状态',
    },
    deviceId: {
      control: 'text',
      description: '设备ID过滤',
    },
    placeholder: {
      control: 'text',
      description: '占位符文本',
    },
    disabled: {
      control: 'boolean',
      description: '是否禁用',
    },
  },
};

export default meta;
type Story = StoryObj<typeof JobSelect>;

/**
 * 基础用法
 */
export const Default: Story = {
  args: {
    placeholder: '请选择任务',
  },
};

/**
 * 显示任务状态
 */
export const WithStatus: Story = {
  args: {
    showStatus: true,
    placeholder: '请选择任务',
  },
};

/**
 * 按设备过滤
 */
export const FilterByDevice: Story = {
  args: {
    deviceId: 'device-001',
    showStatus: true,
    placeholder: '请选择设备任务',
  },
};

/**
 * 多选模式
 */
export const Multiple: Story = {
  args: {
    mode: 'multiple',
    showStatus: true,
    placeholder: '请选择多个任务',
  },
};

/**
 * 禁用状态
 */
export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: '任务选择已禁用',
  },
};

/**
 * 不显示状态
 */
export const WithoutStatus: Story = {
  args: {
    showStatus: false,
    placeholder: '请选择任务',
  },
};
