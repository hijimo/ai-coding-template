import type { Meta, StoryObj } from '@storybook/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import RPASelectDrawerDemo from './demo';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

const meta: Meta<typeof RPASelectDrawerDemo> = {
  title: 'Pages/Jobs/RPASelectDrawer',
  component: RPASelectDrawerDemo,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <QueryClientProvider client={queryClient}>
        <Story />
      </QueryClientProvider>
    ),
  ],
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithMockData: Story = {
  parameters: {
    docs: {
      description: {
        story: '这个故事展示了RPA选择器的完整功能，包括搜索、分页和多选。',
      },
    },
  },
};
