// @ts-nocheck

import { useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, Space } from 'antd';
import { PluginFieldDataTypeEnum } from '@/enums';
import type { ParamsModalRef } from './interface';
import ParamsModal from './ParamsModal';

const meta: Meta<typeof ParamsModal> = {
  title: 'Jobs/ParamsModal',
  component: ParamsModal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 运行模式示例
 */
export const RunMode: Story = {
  args: {
    mode: 'run',
  },
  render: (args) => {
    const modalRef = useRef<ParamsModalRef>(null);

    const mockJsonData = {
      username: {
        label: '用户名',
        type: PluginFieldDataTypeEnum.String,
        required: true,
        placeholder: '请输入用户名',
      },
      password: {
        label: '密码',
        type: PluginFieldDataTypeEnum.String,
        required: true,
        placeholder: '请输入密码',
      },
      email: {
        label: '邮箱',
        type: PluginFieldDataTypeEnum.String,
        required: false,
        placeholder: '请输入邮箱地址',
      },
    };

    const handleOpenModal = () => {
      modalRef.current?.open({
        jsonData: mockJsonData,
        opts: {
          hint: '请填写运行参数，这些参数将用于任务执行。',
        },
      });
    };

    return (
      <div>
        <Button type="primary" onClick={handleOpenModal}>
          打开运行参数弹窗
        </Button>
        <ParamsModal ref={modalRef} {...args} />
      </div>
    );
  },
};

/**
 * 保存模式示例
 */
export const SaveMode: Story = {
  args: {
    mode: 'save',
  },
  render: (args) => {
    const modalRef = useRef<ParamsModalRef>(null);

    const mockJsonData = {
      taskName: {
        label: '任务名称',
        type: PluginFieldDataTypeEnum.String,
        required: true,
        placeholder: '请输入任务名称',
      },
      description: {
        label: '任务描述',
        type: PluginFieldDataTypeEnum.String,
        required: false,
        placeholder: '请输入任务描述',
      },
      priority: {
        label: '优先级',
        type: PluginFieldDataTypeEnum.NUMBER,
        required: true,
        initialValue: '1',
      },
    };

    const handleOpenModal = () => {
      modalRef.current?.open({
        jsonData: mockJsonData,
        opts: {
          hint: '请填写任务保存参数，确认后将保存任务配置。',
        },
      });
    };

    return (
      <div>
        <Button type="primary" onClick={handleOpenModal}>
          打开保存参数弹窗
        </Button>
        <ParamsModal ref={modalRef} {...args} />
      </div>
    );
  },
};

/**
 * 多种模式对比
 */
export const Comparison: Story = {
  render: () => {
    const runModalRef = useRef<ParamsModalRef>(null);
    const saveModalRef = useRef<ParamsModalRef>(null);

    const mockJsonData = {
      param1: {
        label: '参数1',
        type: PluginFieldDataTypeEnum.String,
        required: true,
        placeholder: '请输入参数1',
      },
      param2: {
        label: '参数2',
        type: PluginFieldDataTypeEnum.NUMBER,
        required: false,
        initialValue: '100',
      },
    };

    const handleOpenRunModal = () => {
      runModalRef.current?.open({
        jsonData: mockJsonData,
        opts: {
          hint: '运行模式：点击"运行"按钮执行任务',
        },
      });
    };

    const handleOpenSaveModal = () => {
      saveModalRef.current?.open({
        jsonData: mockJsonData,
        opts: {
          hint: '保存模式：点击"确认"按钮保存配置',
        },
      });
    };

    return (
      <Space>
        <Button type="primary" onClick={handleOpenRunModal}>
          运行模式
        </Button>
        <Button onClick={handleOpenSaveModal}>保存模式</Button>
        <ParamsModal ref={runModalRef} mode="run" />
        <ParamsModal ref={saveModalRef} mode="save" />
      </Space>
    );
  },
};
