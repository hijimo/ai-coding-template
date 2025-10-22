import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useDebounce } from 'ahooks';
import { Badge, Select } from 'antd';
import _sortBy from 'lodash-es/sortBy';
import { getJobList } from '@/services/job';
import type { JobSelectProps } from './interface';

/**
 * 任务选择组件
 */
export const JobSelect: React.FC<JobSelectProps> = ({ showStatus = true, ...selectProps }) => {
  const [keyword, setKeyword] = useState<string>();
  const debouncedKeyword = useDebounce(keyword, { wait: 800 });

  // 使用 React Query 获取任务列表
  const {
    data: jobResponse,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['jobs', debouncedKeyword],
    queryFn: () =>
      getJobList({
        taskName: debouncedKeyword,
        search_info: {
          page_info: {
            page: 1,
            page_size: 50, // 获取足够多的任务用于选择
          },
        },
      }),
    staleTime: 5 * 1000, // 5分钟缓存
  });

  // 提取任务列表数据并按状态排序
  const jobs = useMemo(() => {
    const jobList = jobResponse?.result.list || [];
    // 按启用状态排序，启用的任务排在前面
    return _sortBy(jobList, (job) => !job.enabled);
  }, [jobResponse]);

  // 构建选项数据
  const options = useMemo(() => {
    return jobs.map((job) => ({
      value: job.id,
      label: showStatus ? (
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm font-medium">{job.taskName}</span>
            {job.robotName && <span className="text-xs text-gray-500">{job.robotName}</span>}
          </div>
          <Badge
            text={job.enabled ? '启用' : '禁用'}
            status={job.enabled ? 'success' : 'default'}
          />
        </div>
      ) : (
        <div className="flex flex-col">
          <span className="text-sm font-medium">{job.taskName}</span>
          {job.robotName && <span className="text-xs text-gray-500">{job.robotName}</span>}
        </div>
      ),
      job,
    }));
  }, [jobs, showStatus]);

  return (
    <Select
      {...selectProps}
      loading={isLoading}
      options={options}
      placeholder={selectProps.placeholder || '请选择任务'}
      showSearch
      filterOption={false}
      notFoundContent={error ? '加载失败' : '暂无数据'}
      onSearch={setKeyword}
      allowClear
      onClear={() => setKeyword(undefined)}
      // optionHeight={showStatus ? 56 : 40}
    />
  );
};
