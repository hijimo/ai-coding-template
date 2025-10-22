import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDebounce } from 'ahooks';
import { Select } from 'antd';
import _sortBy from 'lodash-es/sortBy';
import { getMyPluginList } from '@/services/rpa';
import type { RobotSelectProps } from './interface';

/**
 * 机器人选择组件
 */
export const RobotSelect: React.FC<RobotSelectProps> = ({ ...selectProps }) => {
  const [keyword, setKeyword] = useState<string>();
  const debouncedKeyword = useDebounce(keyword, { wait: 800 });

  // 使用 React Query 获取机器人列表
  const {
    data: robotResponse,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['robots', debouncedKeyword],
    queryFn: () =>
      getMyPluginList({
        state: 1,
        search_info: {
          query: [{ field: 'name_cn', value: debouncedKeyword || '', operator: 'like' }],
          page_info: {
            page: 1,
            page_size: 20, // 获取足够多的机器人用于选择
          },
        },
      }),
    staleTime: 5 * 1000, // 5分钟缓存
  });

  // 提取机器人列表数据
  const robots = useMemo(() => {
    const robotList = robotResponse?.result?.data || [];
    // 按照状态和名称排序，优先显示可用的机器人
    return _sortBy(robotList, ['disabled', 'name_cn']);
  }, [robotResponse]);

  // 构建选项数据
  const options = useMemo(() => {
    return robots.map((robot) => {
      const isDisabled = robot.disabled;

      return {
        value: robot._id,
        label: robot.name_cn,
        disabled: isDisabled,
        robot,
      };
    });
  }, [robots]);

  return (
    <Select
      {...selectProps}
      loading={isLoading}
      options={options}
      allowClear
      placeholder={selectProps.placeholder || '请选择机器人'}
      showSearch
      filterOption={false}
      notFoundContent={error ? '加载失败' : '暂无数据'}
      onSearch={setKeyword}
      onClear={() => setKeyword(undefined)}
    />
  );
};
