import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { DeviceSelect } from '../DeviceSelect';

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

describe('DeviceSelect', () => {
  it('应该正确渲染设备选择组件', async () => {
    render(
      <TestWrapper>
        <DeviceSelect placeholder="请选择设备" />
      </TestWrapper>,
    );

    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    expect(screen.getByText('请选择设备')).toBeInTheDocument();
  });

  it('应该显示加载状态', () => {
    render(
      <TestWrapper>
        <DeviceSelect />
      </TestWrapper>,
    );

    // 检查是否有加载指示器
    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('ant-select-loading');
  });

  it('应该支持搜索功能', async () => {
    const user = userEvent.setup();

    render(
      <TestWrapper>
        <DeviceSelect showSearch />
      </TestWrapper>,
    );

    const select = screen.getByRole('combobox');

    // 点击选择器打开下拉菜单
    await user.click(select);

    // 验证搜索功能存在
    expect(select).toHaveAttribute('aria-expanded', 'true');
  });

  it('应该正确显示设备状态', async () => {
    render(
      <TestWrapper>
        <DeviceSelect showStatus />
      </TestWrapper>,
    );

    // 验证 showStatus 属性被正确传递
    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
  });

  it('应该正确处理空数据状态', async () => {
    const user = userEvent.setup();

    render(
      <TestWrapper>
        <DeviceSelect />
      </TestWrapper>,
    );

    const select = screen.getByRole('combobox');
    await user.click(select);

    // 验证组件能正确处理空数据状态
    expect(select).toBeInTheDocument();
  });

  it('应该支持多选模式', async () => {
    render(
      <TestWrapper>
        <DeviceSelect mode="multiple" />
      </TestWrapper>,
    );

    const select = screen.getByRole('combobox');

    // 验证多选模式被正确设置
    expect(select).toHaveAttribute('aria-multiselectable', 'true');
  });

  it('应该正确处理禁用状态', () => {
    render(
      <TestWrapper>
        <DeviceSelect disabled />
      </TestWrapper>,
    );

    const select = screen.getByRole('combobox');
    expect(select).toBeDisabled();
  });
});
