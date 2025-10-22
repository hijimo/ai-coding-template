// @ts-nocheck

import type { Meta, StoryObj } from '@storybook/react';
import { RobotSelect } from './RobotSelect';

const meta: Meta<typeof RobotSelect> = {
  title: 'Components/DataSelect/RobotSelect',
  component: RobotSelect,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '机器人选择组件，支持搜索、状态显示和标签展示功能。',
      },
    },
  },
  argTypes: {
    showStatus: {
      control: 'boolean',
      description: '是否显示机器人状态',
      defaultValue: true,
    },
    showTags: {
      control: 'boolean',
      description: '是否显示机器人标签',
      defaultValue: false,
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
type Story = StoryObj<typeof meta>;

/**
 * 基础用法
 */
export const Default: Story = {
  args: {
    placeholder: '请选择机器人',
    style: { width: 300 },
  },
};

/**
 * 显示状态
 */
export const WithStatus: Story = {
  args: {
    showStatus: true,
    placeholder: '请选择机器人',
    style: { width: 300 },
  },
};

/**
 * 显示标签
 */
export const WithTags: Story = {
  args: {
    showTags: true,
    placeholder: '请选择机器人',
    style: { width: 300 },
  },
};

/**
 * 完整功能
 */
export const Full: Story = {
  args: {
    showStatus: true,
    showTags: true,
    placeholder: '请选择机器人',
    style: { width: 400 },
  },
};

/**
 * 多选模式
 */
export const Multiple: Story = {
  args: {
    mode: 'multiple',
    showStatus: true,
    placeholder: '请选择机器人',
    style: { width: 400 },
  },
};

/**
 * 禁用状态
 */
export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: '请选择机器人',
    style: { width: 300 },
  },
};
