import { useCallback } from 'react';
import _first from 'lodash-es/first';
import _upperCase from 'lodash-es/upperCase';
import { transformPaginationParams } from '@/utils/request';
import type { ResponsePaginationData, ResponsePaginationData2 } from '@/types';

const transformDataToProTable = (result: ResponsePaginationData | ResponsePaginationData2) => {
  return {
    data:
      (result as ResponsePaginationData).result.data ||
      (result as ResponsePaginationData2).result.list,
    total:
      result?.result.totalCount ||
      (result as ResponsePaginationData2)?.result.page_Info?.total_Count ||
      (result as ResponsePaginationData)?.result.page_info?.total_count,
    success: result?.message === 'success',
    pageSize:
      result?.result.pageSize ||
      (result as ResponsePaginationData2)?.result.page_Info?.page_Size ||
      (result as ResponsePaginationData)?.result.page_info?.page_size,
    current:
      result?.result.pageNo ||
      (result as ResponsePaginationData2)?.result.page_Info?.page ||
      (result as ResponsePaginationData)?.result.page_info?.page,
  };
};

const transformOrderBy = (orders: Record<string, 'ascend' | 'descend' | null>) => {
  return _first(
    Object.keys(orders).map((key) => ({
      field: key,
      order: _upperCase(orders[key]?.replace('end', '') || ''),
    })),
  );
};

export type DataLoaderParams = Record<string, unknown>;
export const useTableRequest = (
  dataLoader?: (params: DataLoaderParams) => Promise<ResponsePaginationData>,
  getParams?: (params: Record<string, unknown>) => Record<string, unknown>,
  transform?: (result: ResponsePaginationData) => unknown,
) => {
  const request = useCallback(
    async (
      params: Record<string, unknown>,
      sort: Record<string, 'ascend' | 'descend' | null>,
      // filter: Record<string, unknown>,
    ) => {
      const newParams = {
        ...params,
        // current: undefined,
        order_by: transformOrderBy(sort),
        pageNo: params.current as number,
        pageSize: params.pageSize as number,
        ...getParams?.(params),
      };
      const result = await dataLoader?.(transformPaginationParams(newParams));
      const transformedResult =
        transform?.(result as ResponsePaginationData) ||
        transformDataToProTable(result as ResponsePaginationData);
      return Promise.resolve(transformedResult);
    },
    [dataLoader, getParams, transform],
  );
  return request;
};
