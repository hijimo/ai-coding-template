import React from 'react';
import { Tag, Tooltip } from 'antd';
import type { MenuNodeData } from '@/types';
import { isSupportAutoBindPlat } from './utils';

/**
 * 显示渲染组件
 */
export const DisplayRender: React.FC<{
  labels: string[];
  selectedOptions?: MenuNodeData[] | undefined;
}> = ({ labels, selectedOptions }) => {
  if (!selectedOptions?.length) return <>{labels.join(' / ')}</>;

  const menuIds = selectedOptions.map((opt: MenuNodeData) => opt?.id)?.filter((it) => !!it);
  const isSupported = isSupportAutoBindPlat(menuIds);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span>{labels.join(' / ')}</span>
      {isSupported && (
        <Tooltip title="该平台支持自动绑定店铺，您可以选择让系统为您自动绑定也可以手动选择店铺">
          <Tag color="blue">支持自动绑定</Tag>
        </Tooltip>
      )}
    </div>
  );
};

/**
 * 选项渲染组件
 */
export const OptionRender: React.FC<{ option: MenuNodeData }> = ({ option }) => {
  const isSupported = isSupportAutoBindPlat([option.id]);

  return (
    <div>
      <span>{option.name}</span>
      {isSupported && (
        <Tooltip title="该平台支持自动绑定店铺，您可以选择让系统为您自动绑定也可以手动选择店铺">
          <Tag style={{ marginLeft: 6 }} color="blue">
            支持自动绑定
          </Tag>
        </Tooltip>
      )}
    </div>
  );
};
