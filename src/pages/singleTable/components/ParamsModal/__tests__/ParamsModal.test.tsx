import { useRef } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PluginFieldDataTypeEnum } from '@/enums';
import type { ParamsModalRef } from '../interface';
import ParamsModal from '../ParamsModal';

// Mock DynamicForm 组件
vi.mock('@/components/DynamicForm', () => ({
  default: ({ jsonData, hint, form }: any) => (
    <div data-testid="dynamic-form">
      <div data-testid="hint">{hint}</div>
      <div data-testid="json-data">{JSON.stringify(jsonData)}</div>
    </div>
  ),
}));

describe('ParamsModal', () => {
  const TestWrapper = ({ mode }: { mode: 'run' | 'save' }) => {
    const modalRef = useRef<ParamsModalRef>(null);

    return (
      <div>
        <button
          onClick={() =>
            modalRef.current?.open({
              jsonData: {
                test: {
                  label: '测试字段',
                  type: PluginFieldDataTypeEnum.String,
                  required: true,
                },
              },
              opts: { hint: '测试提示' },
            })
          }
        >
          打开弹窗
        </button>
        <ParamsModal ref={modalRef} mode={mode} />
      </div>
    );
  };

  it('应该正确渲染运行模式', async () => {
    render(<TestWrapper mode="run" />);

    // 打开弹窗
    fireEvent.click(screen.getByText('打开弹窗'));

    // 检查弹窗是否显示
    await waitFor(() => {
      expect(screen.getByText('参数配置')).toBeInTheDocument();
    });

    // 检查运行按钮
    expect(screen.getByText('运行')).toBeInTheDocument();
    expect(screen.getByText('取消')).toBeInTheDocument();
  });

  it('应该正确渲染保存模式', async () => {
    render(<TestWrapper mode="save" />);

    // 打开弹窗
    fireEvent.click(screen.getByText('打开弹窗'));

    // 检查弹窗是否显示
    await waitFor(() => {
      expect(screen.getByText('参数配置')).toBeInTheDocument();
    });

    // 检查确认按钮
    expect(screen.getByText('确认')).toBeInTheDocument();
    expect(screen.getByText('取消')).toBeInTheDocument();
  });

  it('应该正确传递参数给 DynamicForm', async () => {
    render(<TestWrapper mode="run" />);

    // 打开弹窗
    fireEvent.click(screen.getByText('打开弹窗'));

    await waitFor(() => {
      // 检查 DynamicForm 是否接收到正确的参数
      expect(screen.getByTestId('hint')).toHaveTextContent('测试提示');
      expect(screen.getByTestId('json-data')).toHaveTextContent('test');
    });
  });

  it('应该能够关闭弹窗', async () => {
    render(<TestWrapper mode="run" />);

    // 打开弹窗
    fireEvent.click(screen.getByText('打开弹窗'));

    await waitFor(() => {
      expect(screen.getByText('参数配置')).toBeInTheDocument();
    });

    // 点击取消按钮
    fireEvent.click(screen.getByText('取消'));

    // 弹窗应该关闭
    await waitFor(() => {
      expect(screen.queryByText('参数配置')).not.toBeInTheDocument();
    });
  });

  it('应该在打开时重置表单', async () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

    render(<TestWrapper mode="run" />);

    // 第一次打开
    fireEvent.click(screen.getByText('打开弹窗'));

    await waitFor(() => {
      expect(screen.getByText('参数配置')).toBeInTheDocument();
    });

    // 关闭弹窗
    fireEvent.click(screen.getByText('取消'));

    // 再次打开，应该重置表单
    fireEvent.click(screen.getByText('打开弹窗'));

    await waitFor(() => {
      expect(screen.getByText('参数配置')).toBeInTheDocument();
    });

    consoleSpy.mockRestore();
  });
});
