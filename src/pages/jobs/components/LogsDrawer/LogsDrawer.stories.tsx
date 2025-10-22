import React, { useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Button } from 'antd';
import type { LogsDrawerRef } from './interface';
import { LogsDrawer } from './LogsDrawer';

// 创建测试用的 QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const meta: Meta<typeof LogsDrawer> = {
  title: 'Jobs/LogsDrawer',
  component: LogsDrawer,
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <Story />
      </QueryClientProvider>
    ),
  ],
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const LogsDrawerDemo: React.FC = () => {
  const drawerRef = useRef<LogsDrawerRef>(null);

  const handleOpen = () => {
    drawerRef.current?.open(123); // 示例执行ID
  };

  return (
    <div>
      <Button type="primary" onClick={handleOpen}>
        打开日志抽屉
      </Button>
      <LogsDrawer ref={drawerRef} />
    </div>
  );
};

export const Default: Story = {
  render: () => <LogsDrawerDemo />,
};
