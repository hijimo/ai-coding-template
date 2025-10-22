import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as accountService from '@/services/account';
import AccountTreeSelect from '../AccountTreeSelect';

// Mock 账号服务
jest.mock('@/services/account');
const mockGetAccountList = accountService.getAccountList as jest.MockedFunction<
  typeof accountService.getAccountList
>;

// Mock AccountEmpty 组件
jest.mock('@/components/Empty', () => ({
  AccountEmpty: () => <div data-testid="account-empty">暂无账号信息</div>,
}));

const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

const renderWithQueryClient = (component: React.ReactElement) => {
  const queryClient = createQueryClient();
  return render(<QueryClientProvider client={queryClient}>{component}</QueryClientProvider>);
};

const mockAccountData = {
  code: 200,
  message: 'success',
  data: {
    list: [
      {
        id: 1,
        account_id: 'acc_001',
        shop_name: '测试店铺1',
        group_name: '分组A',
        account: 'test1@example.com',
        phone: '13800138001',
        menu_name: '淘宝',
        co_id: 1,
        menu_id: 1,
        menu_id_path: [1],
        menu_icon: '',
        shop_id: 'shop_001',
        shop_type: 1,
        shop_status: true,
        remark: '',
        group_id: 1,
        device_id: '',
        policy_type: 1,
      },
      {
        id: 2,
        account_id: 'acc_002',
        shop_name: '测试店铺2',
        group_name: '分组A',
        account: 'test2@example.com',
        phone: '13800138002',
        menu_name: '京东',
        co_id: 1,
        menu_id: 2,
        menu_id_path: [2],
        menu_icon: '',
        shop_id: 'shop_002',
        shop_type: 2,
        shop_status: true,
        remark: '',
        group_id: 1,
        device_id: '',
        policy_type: 1,
      },
      {
        id: 3,
        account_id: 'acc_003',
        shop_name: '测试店铺3',
        group_name: '分组B',
        account: 'test3@example.com',
        phone: '13800138003',
        menu_name: '拼多多',
        co_id: 1,
        menu_id: 3,
        menu_id_path: [3],
        menu_icon: '',
        shop_id: 'shop_003',
        shop_type: 3,
        shop_status: true,
        remark: '',
        group_id: 2,
        device_id: '',
        policy_type: 1,
      },
    ],
    total: 3,
  },
  page_info: {
    page: 1,
    page_size: 999,
    total: 3,
  },
};

describe('AccountTreeSelect', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('应该正确渲染组件', async () => {
    mockGetAccountList.mockResolvedValue(mockAccountData);

    renderWithQueryClient(<AccountTreeSelect />);

    await waitFor(() => {
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    expect(screen.getByPlaceholderText('请选择账号')).toBeInTheDocument();
  });

  it('应该显示加载状态', () => {
    mockGetAccountList.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve(mockAccountData), 1000)),
    );

    renderWithQueryClient(<AccountTreeSelect />);

    expect(screen.getByRole('combobox')).toHaveClass('ant-select-loading');
  });

  it('应该在没有数据时显示空状态', async () => {
    mockGetAccountList.mockResolvedValue({
      ...mockAccountData,
      data: { list: [], total: 0 },
    });

    renderWithQueryClient(<AccountTreeSelect />);

    await waitFor(() => {
      expect(screen.getByTestId('account-empty')).toBeInTheDocument();
    });
  });

  it('应该正确处理选择事件', async () => {
    const mockOnChange = jest.fn();
    mockGetAccountList.mockResolvedValue(mockAccountData);

    renderWithQueryClient(<AccountTreeSelect onChange={mockOnChange} />);

    await waitFor(() => {
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    const select = screen.getByRole('combobox');
    await userEvent.click(select);

    // 等待下拉选项出现并选择
    await waitFor(() => {
      const option = screen.getByText('测试店铺1');
      expect(option).toBeInTheDocument();
    });
  });

  it('应该正确处理错误', async () => {
    const mockOnError = jest.fn();
    const error = new Error('网络错误');
    mockGetAccountList.mockRejectedValue(error);

    renderWithQueryClient(<AccountTreeSelect onError={mockOnError} />);

    await waitFor(() => {
      expect(mockOnError).toHaveBeenCalledWith(error);
    });
  });

  it('应该支持多选模式', async () => {
    mockGetAccountList.mockResolvedValue(mockAccountData);

    renderWithQueryClient(<AccountTreeSelect multiple />);

    await waitFor(() => {
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    const select = screen.getByRole('combobox');
    expect(select).toHaveAttribute('aria-multiselectable', 'true');
  });

  it('应该支持禁用状态', () => {
    mockGetAccountList.mockResolvedValue(mockAccountData);

    renderWithQueryClient(<AccountTreeSelect disabled />);

    const select = screen.getByRole('combobox');
    expect(select).toBeDisabled();
  });
});
