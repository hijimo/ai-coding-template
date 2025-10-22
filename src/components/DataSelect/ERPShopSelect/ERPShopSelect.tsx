import React, { useCallback, useEffect, useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { Select } from 'antd';
import { getErpShopList } from '@/services/erp';
import type { ERPShopData } from '@/types/account';
import { ERPShopSelectDrawer } from './ERPShopSelectDrawer';
import type { ERPShopSelectProps } from './interface';

const pageSize = 500; // 增大页面大小以减少请求次数

export const ERPShopSelect: React.FC<ERPShopSelectProps> = ({
  onDataChange,
  onChange,
  value,
  placeholder = '请选择ERP店铺',
  multiple = true,
  ...selectProps
}) => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedData, setSelectedData] = useState<ERPShopData[]>([]);
  const [allShopsData, setAllShopsData] = useState<ERPShopData[]>([]);
  const [isDataReady, setIsDataReady] = useState(false);
  const [internalValue, setInternalValue] = useState<number[]>([]); // 内部状态管理Select的值

  // 使用useInfiniteQuery获取所有店铺数据
  const { data, fetchNextPage, hasNextPage, isFetching, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ['erpShopList'],
      queryFn: ({ pageParam = 1 }) =>
        getErpShopList({
          data: {
            search_info: {
              page_info: {
                page: pageParam as number,
                page_size: pageSize,
              },
              order_by: {
                field: 'shop_id',
                order: 'asc',
              },
            },
          },
        }),
      initialPageParam: 1,
      getNextPageParam: (lastPage: unknown, allPages) => {
        const typedLastPage = lastPage as {
          result?: { page_info: { page: number; total_page: number } };
        };
        const { result } = typedLastPage;
        if (!result) return undefined;

        const { page: pageNo = 1, total_page: totalPage = 0 } = result.page_info || {};

        // 如果达到2000条数据限制，停止获取
        if (allPages.length * pageSize >= 2000) return undefined;

        // 如果还有下一页，继续获取
        if (pageNo < totalPage) return pageNo + 1;

        return undefined;
      },
      enabled: true, // 组件加载时就开始获取数据
      staleTime: 5 * 60 * 1000, // 5分钟缓存
      refetchOnMount: false,
      refetchOnWindowFocus: false,
    });

  // 自动获取所有页面数据
  useEffect(() => {
    if (hasNextPage && !isFetchingNextPage && !isFetching) {
      const timer = setTimeout(() => {
        fetchNextPage();
      }, 100); // 添加小延迟避免过于频繁的请求

      return () => clearTimeout(timer);
    }

    // 如果条件不满足，返回 undefined 或者不返回任何值
    return undefined;
  }, [hasNextPage, isFetchingNextPage, isFetching, fetchNextPage]);

  // 处理数据加载完成
  useEffect(() => {
    if (data?.pages && !hasNextPage && !isFetching && !isFetchingNextPage) {
      const allShops = data.pages.flatMap((page) => {
        const typedPage = page as { result?: { data?: ERPShopData[] } };
        return typedPage.result?.data || [];
      });
      setAllShopsData(allShops);
      setIsDataReady(true);
    }
  }, [data, hasNextPage, isFetching, isFetchingNextPage]);

  // 同步外部value到内部状态
  useEffect(() => {
    if (value !== undefined && value !== null) {
      let normalizedValue: number[];

      if (Array.isArray(value)) {
        // 数组类型：单选模式下只使用第一个元素
        normalizedValue = !multiple && value.length > 1 ? [value[0]] : value;
      } else {
        // 非数组类型（单选模式）：转换为数组
        normalizedValue = [value as number];
      }

      setInternalValue(normalizedValue);
      if (allShopsData.length > 0) {
        // 根据shop_id找到对应的完整数据
        const matchedShops = allShopsData.filter((shop) => normalizedValue.includes(shop.shop_id));
        setSelectedData(matchedShops);
      }
    } else {
      setInternalValue([]);
      setSelectedData([]);
    }
  }, [value, allShopsData, multiple]);

  // 处理模式切换时的数据同步
  useEffect(() => {
    // 当从多选切换到单选且已选择多个店铺时，只保留第一个选择并触发 onChange
    if (!multiple && internalValue.length > 1) {
      const firstValue = [internalValue[0]];
      const firstData = selectedData.slice(0, 1);

      setInternalValue(firstValue);
      setSelectedData(firstData);

      // 通知外部组件值的变化
      onChange?.(firstValue, firstData);
      onDataChange?.(firstData);
    }
  }, [multiple, internalValue, selectedData, onChange, onDataChange]);

  // 处理打开抽屉
  const handleOpenDrawer = useCallback(() => {
    // 只有数据准备好了才能打开抽屉
    if (isDataReady) {
      setDrawerVisible(true);
    }
  }, [isDataReady]);

  // 处理关闭抽屉
  const handleCloseDrawer = useCallback(() => {
    setDrawerVisible(false);
  }, []);

  // 处理提交选择的数据
  const handleSubmitData = useCallback(
    (shopData: ERPShopData[]) => {
      setSelectedData(shopData);
      onDataChange?.(shopData);

      // 生成Select组件需要的值格式
      const selectValue = shopData.length > 0 ? shopData.map((item) => item.shop_id) : [];

      // 更新内部状态，确保Select显示正确的值
      setInternalValue(selectValue);

      // 通知外部组件值的变化
      onChange?.(selectValue, shopData);
    },
    [onDataChange, onChange],
  );

  return (
    <>
      <Select
        {...selectProps}
        value={multiple ? internalValue : internalValue[0]}
        open={false}
        placeholder={isLoading || isFetching ? '正在加载店铺数据...' : placeholder}
        onClick={handleOpenDrawer}
        // style={{ cursor: isDataReady ? 'pointer' : 'not-allowed' }}
        disabled={!isDataReady}
        mode={multiple ? 'multiple' : undefined}
        loading={isLoading || isFetching}
        // 添加选项数据以正确显示选中的标签
        options={selectedData.map((shop) => ({
          label: shop.shop_name,
          value: shop.shop_id,
        }))}
      />

      <ERPShopSelectDrawer
        open={drawerVisible}
        multiple={multiple}
        onClose={handleCloseDrawer}
        onSubmit={handleSubmitData}
        selectedData={selectedData}
        allShopsData={allShopsData}
      />
    </>
  );
};
