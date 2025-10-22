import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getJobList } from '@/services/job';
import { JobSelect } from '../JobSelect';

// Mock API
jest.mock('@/services/job');
const mockGetJobList = getJobList as jest.MockedFunction<typeof getJobList>;

const mockJobs = {
  result: {
    list: [
      {
        id: 1,
        taskName: '测试任务1',
        robotName: '机器人A',
        enabled: true,
        robotId: 'robot-001',
        deviceId: 'device-001',
        deviceName: '设备A',
        accountIds: [1],
        coId: 1,
        creator: 1,
        creatorName: '创建者',
        created: '2024-01-01',
        execCount: 5,
        type: 1,
        cronFields: '0 0 * * *',
        args: '{}',
      },
      {
        id: 2,
        taskName: '测试任务2',
        robotName: '机器人B',
        enabled: false,
        robotId: 'robot-002',
        deviceId: 'device-002',
        deviceName: '设备B',
        accountIds: [2],
        coId: 1,
        creator: 1,
        creatorName: '创建者',
        created: '2024-01-02',
        execCount: 3,
        type: 2,
        cronFields: '0 0 * * 1',
        args: '{}',
      },
    ],
    page_info: null,
  },
};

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

describe('JobSelect', () => {
  beforeEach(() => {
    mockGetJobList.mockResolvedValue(mockJobs);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('应该正确渲染任务选择组件', async () => {
    render(<JobSelect />, { wrapper: createWrapper() });

    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByText('请选择任务')).toBeInTheDocument();
  });

  it('应该显示任务列表', async () => {
    const user = userEvent.setup();
    render(<JobSelect />, { wrapper: createWrapper() });

    const select = screen.getByRole('combobox');
    await user.click(select);

    await waitFor(() => {
      expect(screen.getByText('测试任务1')).toBeInTheDocument();
      expect(screen.getByText('测试任务2')).toBeInTheDocument();
    });
  });

  it('应该显示任务状态', async () => {
    const user = userEvent.setup();
    render(<JobSelect showStatus={true} />, { wrapper: createWrapper() });

    const select = screen.getByRole('combobox');
    await user.click(select);

    await waitFor(() => {
      expect(screen.getByText('启用')).toBeInTheDocument();
      expect(screen.getByText('禁用')).toBeInTheDocument();
    });
  });

  it('应该支持搜索功能', async () => {
    const user = userEvent.setup();
    render(<JobSelect />, { wrapper: createWrapper() });

    const select = screen.getByRole('combobox');
    await user.click(select);
    await user.type(select, '测试任务1');

    await waitFor(() => {
      expect(mockGetJobList).toHaveBeenCalled();
    });
  });

  it('应该支持按设备过滤', async () => {
    render(<JobSelect deviceId="device-001" />, { wrapper: createWrapper() });

    await waitFor(() => {
      expect(mockGetJobList).toHaveBeenCalledWith({
        data: {
          device_id: 'device-001',
          search_info: {
            page_info: {
              page: 1,
              page_size: 50,
            },
          },
        },
      });
    });
  });

  it('应该处理加载状态', () => {
    mockGetJobList.mockImplementation(
      () => new Promise(() => {}), // 永不解决的 Promise
    );

    render(<JobSelect />, { wrapper: createWrapper() });

    expect(screen.getByRole('combobox')).toHaveClass('ant-select-loading');
  });

  it('应该处理错误状态', async () => {
    mockGetJobList.mockRejectedValue(new Error('API Error'));

    const user = userEvent.setup();
    render(<JobSelect />, { wrapper: createWrapper() });

    const select = screen.getByRole('combobox');
    await user.click(select);

    await waitFor(() => {
      expect(screen.getByText('加载失败')).toBeInTheDocument();
    });
  });
});
