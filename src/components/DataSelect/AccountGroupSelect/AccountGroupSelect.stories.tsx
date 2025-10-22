import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, Space, Form } from 'antd';

import AccountGroupSelect from './AccountGroupSelect';
import type { AccountGroupSelectRef } from './interface';

const meta: Meta<typeof AccountGroupSelect> = {
  title: 'Components/DataSelect/AccountGroupSelect',
  component: AccountGroupSelect,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    showAddButton: {
      control: 'boolean',
      description: '是否显示添加分组按钮',
    },
    addButtonText: {
      control: 'text',
      description: '添加分组按钮文本',
    },
    placeholder: {
      control: 'text',
      description: '占位符文本',
    },
  },
};

export default meta;
type Story = StoryObj<typeof AccountGroupSelect>;

// 基础用法
export const Default: Story = {
  args: {
    placeholder: '请选择账号分组',
    showAddButton: true,
    addButtonText: '添加分组',
  },
};

// 不显示添加按钮
export const WithoutAddButton: Story = {
  args: {
    placeholder: '请选择账号分组',
    showAddButton: false,
  },
};

// 在表单中使用
export const InForm: Story = {
  render: () => {
    const [form] = Form.useForm();

    return (
      <Form form={form} layout="vertical" style={{ width: 300 }}>
        <Form.Item
          label="账号分组"
          name="group"
          rules={[{ required: true, message: '请选择账号分组' }]}
        >
          <AccountGroupSelect placeholder="请选择账号分组" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" onClick={() => form.submit()}>
            提交
          </Button>
        </Form.Item>
      </Form>
    );
  },
};

// 使用 ref 控制
export const WithRef: Story = {
  render: () => {
    const [selectedValue, setSelectedValue] = useState<number | undefined>();
    const selectRef = React.useRef<AccountGroupSelectRef>(null);

    const handleRefresh = () => {
      selectRef.current?.refresh();
    };

    return (
      <Space direction="vertical" style={{ width: 300 }}>
        <AccountGroupSelect
          ref={selectRef}
          value={selectedValue}
          onChange={setSelectedValue}
          placeholder="请选择账号分组"
        />
        <Space>
          <Button onClick={handleRefresh}>手动刷新</Button>
          <Button onClick={() => setSelectedValue(undefined)}>清空选择</Button>
        </Space>
        <div>当前选择的值: {selectedValue || '未选择'}</div>
      </Space>
    );
  },
};

// 禁用状态
export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: '请选择账号分组',
  },
};

// 多选模式
export const Multiple: Story = {
  args: {
    mode: 'multiple',
    placeholder: '请选择账号分组（可多选）',
    showAddButton: true,
  },
};
