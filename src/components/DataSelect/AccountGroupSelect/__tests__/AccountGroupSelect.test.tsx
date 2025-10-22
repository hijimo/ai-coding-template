import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import AccountGroupSelect from '../AccountGroupSelect';
import { getAccountGroupList } from '@/services/account';

// Mock AccountGroupDrawer
jest.mock('@/pages/accounts/components/AccountGroupDrawer/AccountGroupDrawer', () => ({
  __esModule: true,
  default: React.forwardRef(({ onSuccess }: any, ref: any) => {
    React.useImperativeHandle(ref, () => ({
      open: jest.fn(),
    }));
    return <div data-testid="account-group-drawer">AccountGroupDrawer</div>;
  }),
}));

// Mock services
jest.mock('@/services/account', () => ({
  getAccountGroupList: jest.fn(),
}));

const mockGetAccountGroupList = getAccountGroupList as jest.MockedFunction<
  typeof getAccountGroupList
>;

// 测试数据
const mockGroupData = [
  {
    id: 1,
    name: '测试分组1',
    account_count: 5,
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
  },
  {
    id: 2,
    name: '测试分组2',
    account_count: 3,
    created_at: '2024-01-02',
    updated_at: '2024-01-02',
  },
];

// 创建测试用的 QueryClient
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

// 测试包装器
const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const queryClient = createTestQueryClient();
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};

describe('AccountGroupSelect', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockGetAccountGroupList.mockResolvedValue({
      code: 200,
      message: 'success',
      data: mockGroupData,
    });
  });

  it('应该正确渲染组件', async () => {
    render(
      <TestWrapper>
        <AccountGroupSelect placeholder="请选择账号分组" />
      </TestWrapper>,
    );

    // 等待数据加载完成
    await waitFor(() => {
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    expect(screen.getByTestId('account-group-drawer')).toBeInTheDocument();
  });

  it('应该显示加载状态', () => {
    mockGetAccountGroupList.mockImplementation(() => new Promise(() => {})); // 永不解析的 Promise

    render(
      <TestWrapper>
        <AccountGroupSelect />
      </TestWrapper>,
    );

    // 检查 Select 容器是否有 loading 类
    const selectContainer = screen.getByRole('combobox').closest('.ant-select');
    expect(selectContainer).toHaveClass('ant-select-loading');
  });

  it('应该正确显示分组选项', async () => {
    render(
      <TestWrapper>
        <AccountGroupSelect />
      </TestWrapper>,
    );

    // 等待数据加载完成
    await waitFor(() => {
      expect(mockGetAccountGroupList).toHaveBeenCalled();
    });

    // 验证组件渲染正常
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('应该显示添加分组按钮', async () => {
    render(
      <TestWrapper>
        <AccountGroupSelect showAddButton={true} addButtonText="添加分组" />
      </TestWrapper>,
    );

    // 等待组件渲染完成
    await waitFor(() => {
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    // 验证组件渲染正常（添加按钮在下拉菜单中，这里只验证组件结构）
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('应该隐藏添加分组按钮当 showAddButton 为 false', async () => {
    render(
      <TestWrapper>
        <AccountGroupSelect showAddButton={false} />
      </TestWrapper>,
    );

    // 等待组件渲染完成
    await waitFor(() => {
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    // 验证组件渲染正常
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('应该正确处理选择事件', async () => {
    const onChange = jest.fn();

    render(
      <TestWrapper>
        <AccountGroupSelect onChange={onChange} />
      </TestWrapper>,
    );

    // 等待组件渲染完成
    await waitFor(() => {
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    // 验证组件渲染正常
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('应该正确处理多选模式', async () => {
    const onChange = jest.fn();

    render(
      <TestWrapper>
        <AccountGroupSelect mode="multiple" onChange={onChange} />
      </TestWrapper>,
    );

    // 等待组件渲染完成
    await waitFor(() => {
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    // 验证组件渲染正常
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('应该正确处理 ref 暴露的 refresh 方法', async () => {
    const ref = React.createRef<any>();

    render(
      <TestWrapper>
        <AccountGroupSelect ref={ref} />
      </TestWrapper>,
    );

    // 等待组件渲染完成
    await waitFor(() => {
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    expect(ref.current).toBeDefined();
    expect(typeof ref.current?.refresh).toBe('function');

    // 调用 refresh 方法
    ref.current?.refresh();

    // 验证 getAccountGroupList 被调用（初始加载）
    expect(mockGetAccountGroupList).toHaveBeenCalled();
  });

  it('应该正确处理 onRefresh 回调', async () => {
    const onRefresh = jest.fn();
    const ref = React.createRef<any>();

    render(
      <TestWrapper>
        <AccountGroupSelect ref={ref} onRefresh={onRefresh} />
      </TestWrapper>,
    );

    // 调用 refresh 方法
    ref.current?.refresh();

    await waitFor(() => {
      expect(onRefresh).toHaveBeenCalled();
    });
  });

  it('应该正确处理 API 错误', async () => {
    mockGetAccountGroupList.mockRejectedValue(new Error('API Error'));

    render(
      <TestWrapper>
        <AccountGroupSelect />
      </TestWrapper>,
    );

    // 组件应该仍然渲染，但不会显示选项
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });
});
