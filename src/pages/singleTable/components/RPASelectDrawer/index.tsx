import React, { useEffect, useState } from 'react';
import { Button, Drawer, Space, Typography } from 'antd';
import type { DrawerProps } from 'antd';
import type { RPAListResponseData } from '@/types/rpa';
import RPAList from './RPAList';

const { Title } = Typography;

type RPASelectDrawerProps = Omit<DrawerProps, 'onClose'> & {
  /** 默认选中的RPA ID列表 */
  defaultSelectedIds: string[];
  /** 最大可选数量 */
  maxLength?: number;
  /** 确认选择回调 */
  onSelectConfirm: (selectedData: RPAListResponseData[]) => void;
  /** 关闭回调 */
  onClose?: () => void;
};

const RPASelectDrawer: React.FC<RPASelectDrawerProps> = ({
  defaultSelectedIds,
  maxLength,
  onSelectConfirm,
  onClose,
  ...drawerProps
}) => {
  const [selectedData, setSelectedData] = useState<RPAListResponseData[]>([]);

  // 重置选择状态
  useEffect(() => {
    if (!drawerProps.open) {
      setSelectedData([]);
    }
  }, [drawerProps.open]);

  // 处理确认选择
  const handleConfirm = () => {
    onSelectConfirm(selectedData);
    onClose?.();
  };

  // 处理取消
  const handleCancel = () => {
    onClose?.();
  };

  return (
    <Drawer
      {...drawerProps}
      title="选择机器人"
      width={1200}
      onClose={handleCancel}
      destroyOnHidden
      footer={
        <div style={{ textAlign: 'right' }}>
          <Space>
            <Button onClick={handleCancel}>取消</Button>
            <Button type="primary" onClick={handleConfirm}>
              确认选择 ({selectedData.length})
            </Button>
          </Space>
        </div>
      }
    >
      <div style={{ marginBottom: 16 }}>
        <Title level={5}>
          已选择 {selectedData.length} 个机器人
          {maxLength && ` (最多可选 ${maxLength} 个)`}
        </Title>
      </div>

      <RPAList
        selectedIds={defaultSelectedIds}
        onSelectionChange={setSelectedData}
        maxLength={maxLength}
      />
    </Drawer>
  );
};

export default RPASelectDrawer;
