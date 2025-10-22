import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import LogsDrawer from '../LogsDrawer';

// 创建测试用的 QueryClient
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const queryClient = createTestQueryClient();
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};

describe('LogsDrawer', () => {
  it('应该正确渲染日志抽屉组件', () => {
    const ref = React.createRef<any>();

    render(
      <TestWrapper>
        <LogsDrawer ref={ref} />
      </TestWrapper>,
    );

    // 由于抽屉默认是关闭的，这里主要测试组件能正常挂载
    expect(ref.current).toBeDefined();
  });
});
