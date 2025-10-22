// @ts-nocheck

import type { Meta, StoryObj } from '@storybook/react';
import type { RPAListResponseData } from '@/types/rpa';
import RPACard from './RPACard';

const meta: Meta<typeof RPACard> = {
  title: 'Components/ListItem/RPACard',
  component: RPACard,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockRPAData: RPAListResponseData = {
  _id: '1',
  name: 'test-rpa',
  name_cn: '测试机器人',
  desc: '这是一个用于测试的机器人，具有完整的功能描述。它可以执行各种自动化任务，提高工作效率。',
  logo_url: 'https://via.placeholder.com/40x40?text=RPA',
  endDate: '2024-12-31',
  author: '测试作者',
  version: '1.0.0',
  amplifier: null,
  creation_type: 1,
  download_count: 100,
  is_isolation: 0,
  plugin_readme: '机器人说明',
  plugin_result_readme: '运行结果说明',
  package_size: '10MB',
  permission: {},
  plugin_auth: 0,
  plugin_type: 0,
  score: 4.5,
  status: '正常',
  tags: '自动化,测试',
  purchaseStatus: 1,
  life_period: 'daemon',
  resource_lock: [],
};

export const Default: Story = {
  args: {
    data: mockRPAData,
  },
};

export const Checkable: Story = {
  args: {
    data: mockRPAData,
    checkable: true,
    checked: false,
  },
};

export const Checked: Story = {
  args: {
    data: mockRPAData,
    checkable: true,
    checked: true,
  },
};

export const LongDescription: Story = {
  args: {
    data: {
      ...mockRPAData,
      desc: '这是一个非常长的描述文本，用来测试当描述内容超过200个字符时的显示效果。这个机器人具有非常强大的功能，可以处理各种复杂的业务场景，包括数据处理、文件操作、网页自动化等多种任务类型。它采用了先进的技术架构，确保运行稳定可靠。',
    },
  },
};
