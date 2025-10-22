import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as rpaService from '@/services/rpa';
import { RobotSelect } from '../RobotSelect';

// Mock rpa service
jest.mock('@/services/rpa');
const mockGetMyPluginList = rpaService.getMyPluginList as jest.MockedFunction<
  typeof rpaService.getMyPluginList
>;

// Mock data
const mockRobots = [
  {
    _id: '1',
    name: 'robot1',
    name_cn: '机器人1',
    disabled: false,
    tags: '自动化,测试',
    desc: '测试机器人1',
    author: 'test',
    version: '1.0.0',
  },
  {
    _id: '2',
    name: 'robot2',
    name_cn: '机器人2',
    disabled: true,
    tags: '数据处理',
    desc: '测试机器人2',
    author: 'test',
    version: '1.0.0',
  },
];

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

describe('RobotSelect', () => {
  beforeEach(() => {
    mockGetMyPluginList.mockResolvedValue({
      code: 200,
      message: 'success',
      result: {
        list: mockRobots,
        pageNo: 1,
        pageSize: 50,
        totalCount: 2,
        totalPage: 1,
      },
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('应该正确渲染机器人选择组件', async () => {
    render(<RobotSelect />, { wrapper: createWrapper() });

    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('请选择机器人')).toBeInTheDocument();
  });

  it('应该显示加载状态', () => {
    mockGetMyPluginList.mockImplementation(
      () => new Promise(() => {}), // Never resolves
    );

    render(<RobotSelect />, { wrapper: createWrapper() });

    expect(screen.getByRole('combobox')).toHaveClass('ant-select-loading');
  });

  it('应该在点击时加载机器人列表', async () => {
    const user = userEvent.setup();
    render(<RobotSelect />, { wrapper: createWrapper() });

    await user.click(screen.getByRole('combobox'));

    await waitFor(() => {
      expect(mockGetMyPluginList).toHaveBeenCalledWith({
        search_info: {
          page_info: {
            page: 1,
            page_size: 50,
          },
        },
        name: undefined,
      });
    });
  });

  it('应该支持搜索功能', async () => {
    const user = userEvent.setup();
    render(<RobotSelect />, { wrapper: createWrapper() });

    const select = screen.getByRole('combobox');
    await user.click(select);
    await user.type(select, '机器人1');

    await waitFor(
      () => {
        expect(mockGetMyPluginList).toHaveBeenCalledWith({
          search_info: {
            page_info: {
              page: 1,
              page_size: 50,
            },
          },
          name: '机器人1',
        });
      },
      { timeout: 1000 },
    );
  });

  it('应该正确显示机器人选项', async () => {
    const user = userEvent.setup();
    render(<RobotSelect showStatus showTags />, { wrapper: createWrapper() });

    await user.click(screen.getByRole('combobox'));

    await waitFor(() => {
      expect(screen.getByText('机器人1')).toBeInTheDocument();
      expect(screen.getByText('机器人2')).toBeInTheDocument();
      expect(screen.getByText('可用')).toBeInTheDocument();
      expect(screen.getByText('已禁用')).toBeInTheDocument();
    });
  });

  it('应该处理API错误', async () => {
    mockGetMyPluginList.mockRejectedValue(new Error('API Error'));

    const user = userEvent.setup();
    render(<RobotSelect />, { wrapper: createWrapper() });

    await user.click(screen.getByRole('combobox'));

    await waitFor(() => {
      expect(screen.getByText('加载失败')).toBeInTheDocument();
    });
  });

  it('应该支持自定义占位符', () => {
    render(<RobotSelect placeholder="选择一个机器人" />, { wrapper: createWrapper() });

    expect(screen.getByPlaceholderText('选择一个机器人')).toBeInTheDocument();
  });

  it('应该支持禁用状态', () => {
    render(<RobotSelect disabled />, { wrapper: createWrapper() });

    expect(screen.getByRole('combobox')).toBeDisabled();
  });
});
