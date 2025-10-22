import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as erpService from '@/services/erp';
import type { ERPShopData } from '@/types/account';
import { ERPShopSelect } from '../ERPShopSelect';

// Mock 数据
const mockShopsData: ERPShopData[] = [
  {
    shop_id: 1,
    shop_name: '测试店铺1',
    shop_site: 'Amazon',
    shop_type: 'FBA',
    enabled: 'true',
  },
  {
    shop_id: 2,
    shop_name: '测试店铺2',
    shop_site: 'eBay',
    shop_type: 'FBM',
    enabled: 'true',
  },
];

// Mock getErpShopList 服务
jest.mock('@/services/erp');

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe('ERPShopSelect - 单选模式提交行为', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (erpService.getErpShopList as jest.Mock).mockResolvedValue({
      result: {
        data: mockShopsData,
        page_info: {
          page: 1,
          page_size: 500,
          total_page: 1,
          total_count: mockShopsData.length,
        },
      },
    });
  });

  it('单选模式下点击店铺后抽屉不应该自动关闭', async () => {
    const user = userEvent.setup();
    const handleDataChange = jest.fn();
    const handleChange = jest.fn();

    render(
      <ERPShopSelect
        multiple={false}
        value={[]}
        onDataChange={handleDataChange}
        onChange={handleChange}
      />,
      { wrapper: createWrapper() },
    );

    // 等待数据加载完成
    await waitFor(() => {
      const select = screen.getByRole('combobox');
      expect(select).not.toBeDisabled();
    });

    // 点击打开抽屉
    const select = screen.getByRole('combobox');
    await user.click(select);

    // 等待抽屉打开
    await waitFor(() => {
      expect(screen.getByText('选择ERP店铺')).toBeInTheDocument();
    });

    // 点击第一个店铺
    const shop1Checkbox = screen.getByLabelText('测试店铺1');
    await user.click(shop1Checkbox);

    // 验证抽屉仍然打开（标题仍然存在）
    expect(screen.getByText('选择ERP店铺')).toBeInTheDocument();

    // 验证回调还没有被调用
    expect(handleDataChange).not.toHaveBeenCalled();
  });

  it('单选模式下需要点击提交按钮才能确认选择', async () => {
    const user = userEvent.setup();
    const handleDataChange = jest.fn();
    const handleChange = jest.fn();

    render(
      <ERPShopSelect
        multiple={false}
        value={[]}
        onDataChange={handleDataChange}
        onChange={handleChange}
      />,
      { wrapper: createWrapper() },
    );

    // 等待数据加载完成
    await waitFor(() => {
      const select = screen.getByRole('combobox');
      expect(select).not.toBeDisabled();
    });

    // 点击打开抽屉
    const select = screen.getByRole('combobox');
    await user.click(select);

    // 等待抽屉打开
    await waitFor(() => {
      expect(screen.getByText('选择ERP店铺')).toBeInTheDocument();
    });

    // 点击第一个店铺
    const shop1Checkbox = screen.getByLabelText('测试店铺1');
    await user.click(shop1Checkbox);

    // 验证回调还没有被调用
    expect(handleDataChange).not.toHaveBeenCalled();

    // 点击提交按钮
    const submitButton = screen.getByRole('button', { name: '提交' });
    await user.click(submitButton);

    // 验证抽屉关闭
    await waitFor(() => {
      expect(screen.queryByText('选择ERP店铺')).not.toBeInTheDocument();
    });

    // 验证回调被调用
    expect(handleDataChange).toHaveBeenCalledWith([mockShopsData[0]]);
  });

  it('单选模式下可以切换选择不同的店铺', async () => {
    const user = userEvent.setup();
    const handleDataChange = jest.fn();
    const handleChange = jest.fn();

    render(
      <ERPShopSelect
        multiple={false}
        value={[]}
        onDataChange={handleDataChange}
        onChange={handleChange}
      />,
      { wrapper: createWrapper() },
    );

    // 等待数据加载完成
    await waitFor(() => {
      const select = screen.getByRole('combobox');
      expect(select).not.toBeDisabled();
    });

    // 点击打开抽屉
    const select = screen.getByRole('combobox');
    await user.click(select);

    // 等待抽屉打开
    await waitFor(() => {
      expect(screen.getByText('选择ERP店铺')).toBeInTheDocument();
    });

    // 点击第一个店铺
    const shop1Checkbox = screen.getByLabelText('测试店铺1');
    await user.click(shop1Checkbox);

    // 验证第一个店铺被选中
    expect(shop1Checkbox).toBeChecked();

    // 点击第二个店铺
    const shop2Checkbox = screen.getByLabelText('测试店铺2');
    await user.click(shop2Checkbox);

    // 验证第二个店铺被选中，第一个被取消
    expect(shop2Checkbox).toBeChecked();
    expect(shop1Checkbox).not.toBeChecked();

    // 点击提交按钮
    const submitButton = screen.getByRole('button', { name: '提交' });
    await user.click(submitButton);

    // 验证回调被调用，只包含第二个店铺
    await waitFor(() => {
      expect(handleDataChange).toHaveBeenCalledWith([mockShopsData[1]]);
    });
  });

  it('单选模式下点击关闭按钮不会提交选择', async () => {
    const user = userEvent.setup();
    const handleDataChange = jest.fn();
    const handleChange = jest.fn();

    render(
      <ERPShopSelect
        multiple={false}
        value={[]}
        onDataChange={handleDataChange}
        onChange={handleChange}
      />,
      { wrapper: createWrapper() },
    );

    // 等待数据加载完成
    await waitFor(() => {
      const select = screen.getByRole('combobox');
      expect(select).not.toBeDisabled();
    });

    // 点击打开抽屉
    const select = screen.getByRole('combobox');
    await user.click(select);

    // 等待抽屉打开
    await waitFor(() => {
      expect(screen.getByText('选择ERP店铺')).toBeInTheDocument();
    });

    // 点击第一个店铺
    const shop1Checkbox = screen.getByLabelText('测试店铺1');
    await user.click(shop1Checkbox);

    // 点击关闭按钮
    const closeButton = screen.getByRole('button', { name: '关闭' });
    await user.click(closeButton);

    // 验证抽屉关闭
    await waitFor(() => {
      expect(screen.queryByText('选择ERP店铺')).not.toBeInTheDocument();
    });

    // 验证回调没有被调用
    expect(handleDataChange).not.toHaveBeenCalled();
  });
});
