// @ts-nocheck

import type { Meta, StoryObj } from '@storybook/react';
import type { Device } from '@/types/device';
import DeviceCard from './DeviceCard';

const meta: Meta<typeof DeviceCard> = {
  title: 'Components/ListItem/DeviceCard',
  component: DeviceCard,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// 模拟设备数据
const mockDevice: Device = {
  co_id: 1,
  device_id: 'DEV001',
  device_name: '办公室电脑-01',
  display_name: '张三的工作电脑',
  is_online: true,
  last_u_id: 123,
  last_u_name: '张三',
  last_online_time: '2024-01-15 14:30:25',
};

const mockOfflineDevice: Device = {
  co_id: 1,
  device_id: 'DEV002',
  device_name: '会议室电脑-02',
  display_name: '会议室设备',
  is_online: false,
  last_u_id: 456,
  last_u_name: '李四',
  last_online_time: '2024-01-14 18:45:12',
};

export const Online: Story = {
  args: {
    data: mockDevice,
    style: { width: 300 },
  },
};

export const Offline: Story = {
  args: {
    data: mockOfflineDevice,
    style: { width: 300 },
  },
};

export const WithCustomProps: Story = {
  args: {
    data: mockDevice,
    style: { width: 300 },
    size: 'small',
    hoverable: true,
  },
};
