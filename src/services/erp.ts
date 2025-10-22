import request from '@/utils/dropletRequest';
import type { ERPShopData, PageRequestParams, ResponsePaginationData } from '@/types';

export async function getErpShopList(
  params: PageRequestParams,
): Promise<ResponsePaginationData<ERPShopData[]>> {
  return request('/api/jst_erp_open/get_erp_shop_list', {
    method: 'POST',
    data: params,
  });
}
