import { useCallback, useState } from 'react';
import { getErpShopList } from '@/services/erp';
import type { ERPShopData } from '@/types';

type ERPListResponse = {
  result: {
    data: ERPShopData[];
    page_info: {
      page: number;
      total_page: number;
    };
  };
};

export const useErpShop = () => {
  const [isLoading, setIsLoading] = useState(false);

  // 获取所有店铺数据的方法
  const getAllShops = useCallback(async () => {
    setIsLoading(true);

    try {
      let allShops: ERPShopData[] = [];
      let currentPage = 1;
      let hasMore = true;

      while (hasMore) {
        const response = (await getErpShopList({
          data: {
            search_info: {
              page_info: {
                page: currentPage,
                page_size: 500,
              },
            },
          },
        })) as unknown as ERPListResponse;

        const { data: pageData, page_info } = response.result;

        // 合并当前页数据
        if (pageData && pageData.length > 0) {
          allShops = [...allShops, ...pageData];
        }

        // 判断是否还有下一页
        hasMore = page_info && page_info.page < page_info.total_page;
        currentPage++;

        console.log(
          'joseph-当前页:',
          page_info?.page,
          '总页数:',
          page_info?.total_page,
          '是否继续:',
          hasMore,
        );
      }

      // 按店铺名称排序
      const sortedShops = allShops.sort((a, b) => a.shop_name.localeCompare(b.shop_name));

      console.log('joseph-获取完成，总店铺数:', sortedShops.length);
      return sortedShops;
    } catch (error) {
      console.error('获取店铺数据失败:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    getAllShops,
    isLoading,
  };
};
