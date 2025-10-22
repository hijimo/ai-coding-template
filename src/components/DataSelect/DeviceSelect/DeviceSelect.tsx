import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDebounce } from 'ahooks';
import { Badge, Select } from 'antd';
import _sortBy from 'lodash-es/sortBy';
import { getDeviceList } from '@/services/device';
import type { DeviceSelectProps } from './interface';

/**
 * 设备选择组件
 */
export const DeviceSelect: React.FC<DeviceSelectProps> = ({
  showStatus = true,
  ...selectProps
}) => {
  const [keyword, setKeyword] = useState<string>();
  const debouncedKeyword = useDebounce(keyword, { wait: 800 });
  // 使用 React Query 获取设备列表
  const {
    data: deviceResponse,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['devices', debouncedKeyword],
    queryFn: () =>
      getDeviceList({
        data: {
          deviceName: debouncedKeyword,
          search_info: {
            page_info: {
              page: 1,
              page_size: 20, // 获取足够多的设备用于选择
            },
          },
        },
      }),
    staleTime: 5 * 1000, // 5分钟缓存
  });

  // 提取设备列表数据
  const devices = useMemo(() => {
    return _sortBy(deviceResponse?.result.list || [], 'isOnline').reverse();
  }, [deviceResponse]);

  // 构建选项数据
  const options = useMemo(() => {
    return devices.map((device) => ({
      value: device.deviceId,
      label: showStatus ? (
        <div className="flex items-center justify-between">
          <span className="truncate max-w-[80%]">{device.displayName || device.deviceName}</span>
          <Badge
            text={device.isOnline ? '在线' : '离线'}
            status={device.isOnline ? 'success' : 'error'}
          />
        </div>
      ) : (
        device.deviceName
      ),
      device,
    }));
  }, [devices, showStatus]);

  return (
    <Select
      {...selectProps}
      loading={isLoading}
      options={options}
      placeholder={selectProps.placeholder || '请选择设备'}
      showSearch
      allowClear
      filterOption={false}
      notFoundContent={error ? '加载失败' : '暂无数据'}
      onSearch={setKeyword}
      onClear={() => setKeyword(undefined)}
    />
  );
};
