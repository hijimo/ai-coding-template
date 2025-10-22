// @ts-nocheck

import type { Meta, StoryObj } from '@storybook/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DeviceSelect } from './DeviceSelect';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const meta: Meta<typeof DeviceSelect> = {
  title: 'Components/DataSelect/DeviceSelect',
  component: DeviceSelect,
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <div style={{ width: 300 }}>
          <Story />
        </div>
      </QueryClientProvider>
    ),
  ],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '设备选择组件，基于 Ant Design Select 组件，支持搜索和状态显示。',
      },
    },
  },
  argTypes: {
    showStatus: {
      control: 'boolean',
      description: '是否显示设备状态',
    },
    deviceType: {
      control: 'select',
      options: ['robot', 'sensor', undefined],
      description: '设备类型过滤',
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
type Story = StoryObj<typeof DeviceSelect>;

/**
 * 基础用法
 */
export const Default: Story = {
  args: {
    placeholder: '请选择设备',
  },
};

/**
 * 显示设备状态
 */
export const WithStatus: Story = {
  args: {
    showStatus: true,
    placeholder: '请选择设备',
  },
};

/**
 * 按设备类型过滤
 */
export const FilterByType: Story = {
  args: {
    deviceType: 'robot',
    showStatus: true,
    placeholder: '请选择机器人设备',
  },
};

/**
 * 多选模式
 */
export const Multiple: Story = {
  args: {
    mode: 'multiple',
    showStatus: true,
    placeholder: '请选择多个设备',
  },
};

/**
 * 禁用状态
 */
export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: '设备选择已禁用',
  },
};
