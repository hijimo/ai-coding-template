import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { message } from 'antd';
import { saveAccountGroupInfo } from '@/services/account';
import AccountGroupEditDrawer from '../AccountGroupEditDrawer';
import type { AccountGroupDrawerRef } from '../interface';

// Mock antd message
jest.mock('antd', () => ({
  code: 0,
  ...jest.requireActual('antd'),
  message: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

// Mock services
jest.mock('@/services/account', () => ({
  saveAccountGroupInfo: jest.fn(),
}));

const mockSaveAccountGroupInfo = saveAccountGroupInfo as jest.MockedFunction<
  typeof saveAccountGroupInfo
>;

describe('AccountGroupDrawer', () => {
  let drawerRef: React.RefObject<AccountGroupDrawerRef>;
  let queryClient: QueryClient;

  beforeEach(() => {
    drawerRef = React.createRef<AccountGroupDrawerRef>();
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
        mutations: {
          retry: false,
        },
      },
    });
    jest.clearAllMocks();
  });

  const renderComponent = (): ReturnType<typeof render> => {
    return render(
      <QueryClientProvider client={queryClient}>
        <AccountGroupEditDrawer ref={drawerRef} />
      </QueryClientProvider>,
    );
  };

  // 辅助函数：查找按钮
  const getSubmitButton = () => {
    return screen.getByTestId('submit-button');
  };

  it('应该正确渲染组件', () => {
    renderComponent();
    expect(screen.queryByText('新建分组')).not.toBeInTheDocument();
  });

  it('应该能够打开新建模式的Drawer', () => {
    renderComponent();
    drawerRef.current?.open();
    // 添加500ms动画延迟，需等待Drawer动画完成后再断言
    return waitFor(
      () => {
        expect(screen.getByText('新建分组')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('请输入分组名称')).toBeInTheDocument();
      },
      { timeout: 1000 },
    );
  });

  it('应该能够打开编辑模式的Drawer', async () => {
    renderComponent();
    drawerRef.current?.open({ id: 1, name: '测试分组' });

    await waitFor(
      () => {
        expect(screen.getByText('编辑分组')).toBeInTheDocument();
        expect(screen.getByDisplayValue('测试分组')).toBeInTheDocument();
      },
      { timeout: 1000 },
    );
  });

  it('应该能够关闭Drawer', async () => {
    renderComponent();
    drawerRef.current?.open();

    await waitFor(
      () => {
        expect(screen.getByText('新建分组')).toBeInTheDocument();
      },
      { timeout: 1000 },
    );

    drawerRef.current?.hide();
    await waitFor(
      () => {
        const drawer = screen.queryByText('新建分组');
        expect(drawer).not.toBeVisible();
      },
      { timeout: 1000 },
    );
  });

  it('应该验证必填字段', async () => {
    renderComponent();
    drawerRef.current?.open();

    await waitFor(
      () => {
        const submitButton = getSubmitButton();
        fireEvent.click(submitButton);
      },
      { timeout: 1000 },
    );

    await waitFor(() => {
      expect(screen.getByText('请输入分组名称')).toBeInTheDocument();
    });
  });

  it('应该成功创建分组', async () => {
    mockSaveAccountGroupInfo.mockResolvedValueOnce({
      code: 0,
      message: '成功',
      data: { is_init: false },
    });

    renderComponent();
    drawerRef.current?.open();

    await waitFor(
      () => {
        const nameInput = screen.getByTestId('name-input');
        const submitButton = getSubmitButton();

        fireEvent.change(nameInput, { target: { value: '新分组' } });
        fireEvent.click(submitButton);
      },
      { timeout: 1000 },
    );

    await waitFor(() => {
      expect(mockSaveAccountGroupInfo).toHaveBeenCalledWith({
        name: '新分组',
        remark: '',
      });
      expect(message.success).toHaveBeenCalledWith('分组创建成功');
    });
  });

  it('应该成功更新分组', async () => {
    mockSaveAccountGroupInfo.mockResolvedValueOnce({
      code: 0,
      message: '成功',
      data: { is_init: false },
    });

    renderComponent();
    drawerRef.current?.open({ id: 1, name: '测试分组' });

    await waitFor(
      () => {
        const nameInput = screen.getByTestId('name-input');
        const submitButton = getSubmitButton();

        fireEvent.change(nameInput, { target: { value: '更新分组' } });
        fireEvent.click(submitButton);
      },
      { timeout: 1000 },
    );

    await waitFor(
      () => {
        expect(mockSaveAccountGroupInfo).toHaveBeenCalledWith({
          id: 1,
          name: '更新分组',
          remark: '',
        });
        expect(message.success).toHaveBeenCalledWith('分组更新成功');
      },
      { timeout: 1000 },
    );
  });

  it('应该处理保存失败的情况', async () => {
    mockSaveAccountGroupInfo.mockResolvedValueOnce({
      code: 1,
      message: '保存失败',
    });

    renderComponent();
    drawerRef.current?.open();

    await waitFor(
      () => {
        const nameInput = screen.getByTestId('name-input');
        const submitButton = getSubmitButton();

        fireEvent.change(nameInput, { target: { value: '新分组' } });
        fireEvent.click(submitButton);
      },
      { timeout: 1000 },
    );

    await waitFor(
      () => {
        expect(message.error).toHaveBeenCalledWith('保存失败');
      },
      { timeout: 1000 },
    );
  });

  it('应该处理网络错误', async () => {
    renderComponent();
    drawerRef.current?.open();

    await waitFor(
      () => {
        const nameInput = screen.getByTestId('name-input');
        const submitButton = getSubmitButton();
        fireEvent.change(nameInput, { target: { value: '新分组' } });
        fireEvent.click(submitButton);
        mockSaveAccountGroupInfo.mockRejectedValueOnce(new Error('网络错误'));
      },
      { timeout: 1000 },
    );

    await waitFor(() => {
      expect(message.error).toHaveBeenCalledWith('网络错误');
    });
  });
});
