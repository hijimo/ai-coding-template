import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import type { RPAListResponseData } from '@/types/rpa';
import RPACard from '../RPACard';

const mockRPAData: RPAListResponseData = {
  _id: '1',
  name: 'test-rpa',
  name_cn: '测试机器人',
  desc: '这是一个测试机器人',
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

describe('RPACard', () => {
  it('应该正确渲染RPA信息', () => {
    render(<RPACard data={mockRPAData} />);

    expect(screen.getByText('测试机器人')).toBeInTheDocument();
    expect(screen.getByText('这是一个测试机器人')).toBeInTheDocument();
    expect(screen.getByText(/有效期至 2024-12-31/)).toBeInTheDocument();
  });

  it('当checkable为true时应该显示复选框', () => {
    render(<RPACard data={mockRPAData} checkable />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
  });

  it('应该正确处理选择状态变化', () => {
    const onCheckedChange = jest.fn();
    render(
      <RPACard data={mockRPAData} checkable checked={false} onCheckedChange={onCheckedChange} />,
    );

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);

    expect(onCheckedChange).toHaveBeenCalledWith(true, mockRPAData);
  });

  it('点击卡片应该触发选择状态变化', () => {
    const onCheckedChange = jest.fn();
    render(
      <RPACard data={mockRPAData} checkable checked={false} onCheckedChange={onCheckedChange} />,
    );

    const card = screen.getByText('测试机器人').closest('.ant-card');
    fireEvent.click(card!);

    expect(onCheckedChange).toHaveBeenCalledWith(true, mockRPAData);
  });

  it('应该正确截断长描述', () => {
    const longDesc = 'a'.repeat(250);
    const dataWithLongDesc = { ...mockRPAData, desc: longDesc };

    render(<RPACard data={dataWithLongDesc} />);

    const description = screen.getByText(longDesc.slice(0, 200));
    expect(description).toBeInTheDocument();
  });
});
