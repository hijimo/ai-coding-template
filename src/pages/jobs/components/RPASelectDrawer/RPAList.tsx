import React, { useCallback, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, Divider, Form, Input, List, message, Pagination, Spin } from 'antd';
import { RPACard } from '@/components/ListItem/RPACard';
import { transformPaginationParams } from '@/utils/request';
import { getMyPluginList } from '@/services/rpa';
import type { RPAListResponseData } from '@/types/rpa';
import styles from './index.module.css';

type RPAListProps = {
  /** 已选择的RPA ID列表 */
  selectedIds: string[];
  /** 最大可选数量 */
  maxLength?: number;
  /** 选择状态变化回调 */
  onSelectionChange: (selectedData: RPAListResponseData[]) => void;
};

const RPAList: React.FC<RPAListProps> = ({ selectedIds, maxLength, onSelectionChange }) => {
  const [form] = Form.useForm();

  // API 查询参数
  const params = {
    pageNo: 1,
    pageSize: 500, // 调整为300，一次性获取更多数据
    state: 1, // 固定参数
    order_by: {
      field: 'expire_time',
      order: 'desc',
    },
  };

  // 前端搜索关键词
  const [searchKeyword, setSearchKeyword] = useState<string>('');

  // 前端分页参数
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);

  // 存储所有已选择的RPA数据（跨页面保持）
  const [selectedDataMap, setSelectedDataMap] = useState<Map<string, RPAListResponseData>>(
    new Map(),
  );

  // 获取RPA列表数据
  const { data, isLoading, error } = useQuery({
    queryKey: ['myPluginList', params],
    queryFn: () =>
      getMyPluginList(
        transformPaginationParams({
          ...params,
          // order_by: {
          //   field: 'droplet_updated_at',
          //   order: 'desc',
          // },
        }),
      ),
  });

  // 使用 useMemo 包装 allRpaList 避免依赖变化
  const allRpaList = useMemo(() => data?.result?.data || [], [data?.result?.data]);

  // 前端搜索过滤
  const filteredRpaList = useMemo(() => {
    if (!searchKeyword.trim()) {
      return allRpaList;
    }
    return allRpaList.filter(
      (rpa) =>
        rpa.name_cn?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        rpa.name?.toLowerCase().includes(searchKeyword.toLowerCase()),
    );
  }, [allRpaList, searchKeyword]);

  // 前端分页
  const paginatedRpaList = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredRpaList.slice(startIndex, endIndex);
  }, [filteredRpaList, currentPage, pageSize]);

  const totalCount = filteredRpaList.length;

  // 处理分页变化
  const handlePageChange = (page: number, size: number) => {
    setCurrentPage(page);
    setPageSize(size);
  };

  // 处理搜索
  const handleSearch = useCallback((values: { name_cn?: string }) => {
    setSearchKeyword(values.name_cn || '');
    setCurrentPage(1); // 搜索时重置到第一页
  }, []);

  // 处理单个RPA选择状态变化
  const handleRPACheckedChange = useCallback(
    (checked: boolean, rpaData: RPAListResponseData) => {
      const newSelectedDataMap = new Map(selectedDataMap);

      if (checked) {
        // 检查是否超过最大选择数量
        if (maxLength && newSelectedDataMap.size >= maxLength) {
          message.warning(`最多只能选择 ${maxLength} 个机器人`);
          return; // 超过最大数量，不允许继续选择
        }

        newSelectedDataMap.set(rpaData._id, rpaData);
      } else {
        newSelectedDataMap.delete(rpaData._id);
      }

      setSelectedDataMap(newSelectedDataMap);
      onSelectionChange(Array.from(newSelectedDataMap.values()));
    },
    [selectedDataMap, onSelectionChange, maxLength],
  );

  // 初始化已选择的数据（仅在组件首次加载时执行）
  React.useEffect(() => {
    if (selectedIds.length > 0 && allRpaList.length > 0) {
      const newSelectedDataMap = new Map<string, RPAListResponseData>();
      allRpaList.forEach((rpa) => {
        if (selectedIds.includes(rpa._id)) {
          newSelectedDataMap.set(rpa._id, rpa);
        }
      });
      setSelectedDataMap(newSelectedDataMap);
      onSelectionChange(Array.from(newSelectedDataMap.values()));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allRpaList]); // 只依赖 allRpaList，selectedIds 仅作为初始值

  if (error) {
    return (
      <Card>
        <div style={{ textAlign: 'center', padding: '50px 0' }}>
          <p>加载机器人列表失败，请稍后重试</p>
        </div>
      </Card>
    );
  }

  return (
    <div>
      {/* 搜索框 */}
      <Card
        className={styles.searchCard}
        classNames={{
          body: styles.searchCardBody,
        }}
        variant="borderless"
      >
        <Form form={form} onFinish={handleSearch} layout="inline">
          <Form.Item name="name_cn" style={{ flex: 1 }}>
            <Input.Search
              placeholder="请输入机器人名称"
              allowClear
              value={searchKeyword}
              onSearch={() => form.submit()}
              enterButton="搜索"
            />
          </Form.Item>
        </Form>
      </Card>
      <Divider />

      {/* RPA列表 */}
      <Spin spinning={isLoading}>
        <List<RPAListResponseData>
          rowKey="_id"
          grid={{
            gutter: 16,
            xs: 1,
            sm: 2,
            md: 3,
            lg: 3,
            xl: 3,
            xxl: 3,
          }}
          dataSource={paginatedRpaList}
          renderItem={(rpa) => {
            const isSelected = selectedDataMap.has(rpa._id);
            // 如果已达到最大选择数量且当前项未被选中，则禁用
            const isDisabled = maxLength && selectedDataMap.size >= maxLength && !isSelected;

            return (
              <List.Item>
                <RPACard
                  data={rpa}
                  checkable
                  checked={isSelected}
                  disabled={!!isDisabled}
                  onCheckedChange={handleRPACheckedChange}
                />
              </List.Item>
            );
          }}
        />
      </Spin>

      {/* 分页组件 */}
      {totalCount > 0 && (
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={totalCount}
            showSizeChanger
            showQuickJumper
            showTotal={(total, range) => `第 ${range[0]}-${range[1]} 条/总共 ${total} 条`}
            pageSizeOptions={['10', '20', '50', '100']}
            onChange={handlePageChange}
            onShowSizeChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
};

export default RPAList;
