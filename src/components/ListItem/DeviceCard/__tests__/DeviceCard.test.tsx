import { render, screen } from '@testing-library/react';
import type { Device } from '@/types/device';
import DeviceCard from '../DeviceCard';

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
  ...mockDevice,
  is_online: false,
  display_name: '离线设备',
};

describe('DeviceCard', () => {
  it('应该正确渲染设备信息', () => {
    render(<DeviceCard data={mockDevice} />);

    // 检查标题
    expect(screen.getByText('张三的工作电脑')).toBeInTheDocument();

    // 检查设备ID和名称
    expect(screen.getByText('DEV001')).toBeInTheDocument();
    expect(screen.getByText('办公室电脑-01')).toBeInTheDocument();

    // 检查最后使用信息
    expect(screen.getByText('张三')).toBeInTheDocument();
    expect(screen.getByText('2024-01-15 14:30:25')).toBeInTheDocument();
  });

  it('应该正确显示在线状态', () => {
    render(<DeviceCard data={mockDevice} />);
    expect(screen.getByText('在线')).toBeInTheDocument();
  });

  it('应该正确显示离线状态', () => {
    render(<DeviceCard data={mockOfflineDevice} />);
    expect(screen.getByText('离线')).toBeInTheDocument();
  });

  it('应该支持传递额外的 Card 属性', () => {
    const { container } = render(
      <DeviceCard data={mockDevice} size="small" className="custom-class" />,
    );

    const card = container.querySelector('.ant-card-small');
    expect(card).toBeInTheDocument();
    expect(card).toHaveClass('custom-class');
  });
});
