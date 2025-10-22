/**
 * Mock 开关组件
 * 仅在开发环境显示，用于快速切换 Mock 模式
 */

import React from 'react';
import { ApiOutlined, DatabaseOutlined } from '@ant-design/icons';
import { FloatButton, Tooltip } from 'antd';

type MockToggleProps = {
  /** 是否启用 Mock */
  enabled?: boolean;
  /** 切换回调 */
  onChange?: (enabled: boolean) => void;
};

const MockToggle: React.FC<MockToggleProps> = ({ enabled = false, onChange }) => {
  // 只在开发环境显示
  if (!import.meta.env.DEV) {
    return null;
  }

  const handleToggle = (checked: boolean) => {
    onChange?.(checked);

    // 刷新页面以应用新的 Mock 设置
    if (window.confirm(`${checked ? '启用' : '禁用'} Mock 模式需要刷新页面，是否继续？`)) {
      // 更新 localStorage 中的设置
      localStorage.setItem('VITE_USE_MOCK', checked.toString());
      window.location.reload();
    }
  };

  return (
    <Tooltip
      title={
        <div>
          <div>Mock 模式: {enabled ? '已启用' : '已禁用'}</div>
          <div style={{ fontSize: '12px', opacity: 0.8 }}>
            {enabled ? '使用本地 Mock 数据' : '使用真实 API 接口'}
          </div>
        </div>
      }
      placement="left"
    >
      <FloatButton
        icon={enabled ? <DatabaseOutlined /> : <ApiOutlined />}
        type={enabled ? 'primary' : 'default'}
        style={{
          right: 24,
          bottom: 80,
        }}
        onClick={() => handleToggle(!enabled)}
      />
    </Tooltip>
  );
};

/**
 * 获取当前 Mock 状态
 */
export const getMockStatus = (): boolean => {
  // 优先从 localStorage 读取
  const localSetting = localStorage.getItem('VITE_USE_MOCK');
  if (localSetting !== null) {
    return localSetting === 'true';
  }

  // 其次从环境变量读取
  return import.meta.env.VITE_USE_MOCK === 'true';
};

/**
 * 带有状态管理的 Mock 开关组件
 */
export const MockToggleWithState: React.FC = () => {
  const [enabled, setEnabled] = React.useState(getMockStatus);

  return <MockToggle enabled={enabled} onChange={setEnabled} />;
};

export default MockToggle;
