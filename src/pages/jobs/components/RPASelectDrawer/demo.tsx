import React, { useState } from 'react';
import { Button, Card, Space, Tag } from 'antd';
import type { RPAListResponseData } from '@/types/rpa';
import RPASelectDrawer from './index';

/**
 * RPASelectDrawer 演示组件
 */
const RPASelectDrawerDemo: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedRPAs, setSelectedRPAs] = useState<RPAListResponseData[]>([]);

  const handleSelectConfirm = (rpas: RPAListResponseData[]) => {
    setSelectedRPAs(rpas);
    setDrawerOpen(false);
    // eslint-disable-next-line no-console
    console.log('选择的机器人:', rpas);
  };

  const handleClearSelection = () => {
    setSelectedRPAs([]);
  };

  return (
    <Card title="RPA选择器演示" style={{ margin: 20 }}>
      <Space direction="vertical" style={{ width: '100%' }}>
        <div>
          <Space>
            <Button type="primary" onClick={() => setDrawerOpen(true)}>
              选择机器人
            </Button>
            <Button onClick={handleClearSelection} disabled={selectedRPAs.length === 0}>
              清空选择
            </Button>
          </Space>
        </div>

        <div>
          <h4>已选择的机器人 ({selectedRPAs.length}):</h4>
          {selectedRPAs.length === 0 ? (
            <p style={{ color: '#999' }}>暂未选择任何机器人</p>
          ) : (
            <Space wrap>
              {selectedRPAs.map((rpa) => (
                <Tag key={rpa._id} color="blue">
                  {rpa.name_cn}
                </Tag>
              ))}
            </Space>
          )}
        </div>
      </Space>

      <RPASelectDrawer
        open={drawerOpen}
        defaultSelectedIds={selectedRPAs.map((rpa) => rpa._id)}
        onSelectConfirm={handleSelectConfirm}
        onClose={() => setDrawerOpen(false)}
      />
    </Card>
  );
};

export default RPASelectDrawerDemo;
