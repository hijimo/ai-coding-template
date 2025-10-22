import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode } from 'react';
import { useDeviceList } from '../useDeviceList';

// Mock 设备服务
jest.mock('@/services/device', () => ({
  getDeviceList: jest.fn(),
}));

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe('useDeviceList', () => {
  it('应该正确构造查询参数', async () => {
    const { getDeviceList } = require('@/services/device');
    
    // Mock 返回数据
    getDeviceList.mockResolvedValue({
      result: {
        list: [],
        page_info: {
          total: 0,
          page: 1,
          page_size: 20,
        },
      },
    });

    const { result } = renderHook(
      () => useDeviceList({
        pageNo: 1,
        pageSize: 20,
        category: 'windows',
        author: 'user1',
        status: 'online',
      }),
      {
        wrapper: createWrapper(),
      }
    );

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    // 验证调用参数
    expect(getDeviceList).toHaveBeenCalledWith({
      data: {
        search_info: {
          page_info: {
            page: 1,
            page_size: 20,
          },
        },
      },
      category: 'windows',
      author: 'user1',
      status: 'online',
    });
  });

  it('应该处理错误情况', async () => {
    const { getDeviceList } = require('@/services/device');
    
    // Mock 错误
    getDeviceList.mockRejectedValue(new Error('网络错误'));

    const { result } = renderHook(
      () => useDeviceList({
        pageNo: 1,
        pageSize: 20,
      }),
      {
        wrapper: createWrapper(),
      }
    );

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBeInstanceOf(Error);
  });
});