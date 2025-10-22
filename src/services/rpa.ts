import request from '@/utils/dropletRequest';
import type {
  ResponseData,
  ResponsePaginationData,
  ResponsePaginationData2,
  RPAAuthData,
  RPAListResponseData,
  RPALogItem,
} from '@/types';

/**
 * 机器人插件市场-执行日志记录列表
 * @param data 查询参数
 * @returns
 */
export async function getRPALogList(data: {
  // search_info: {
  //   page_info: {
  //     page: number;
  //     page_size: number;
  //   };
  //   orderBy: {
  //     field: string;
  //     order: 'ASC' | 'DESC';
  //   };
  // };
  robot_name?: string;
  start_time?: string;
  end_time?: string;
}): Promise<ResponsePaginationData<RPALogItem[]>> {
  return request('/api/paas/get_rpa_log_list', {
    method: 'POST',
    data: { data },
  });
}

/**
 * 获取机器人标签
 * @param params getPluginDetail
 * @returns
 */
export async function getPluginTags(): Promise<ResponsePaginationData<RPAListResponseData[]>> {
  return request('/api/paas/rpa_tags');
}

/**
 * 获取机器人详情
 * @param params getPluginDetail
 * @returns
 */
export async function getPluginDetail(id: string): Promise<ResponseData<RPAListResponseData>> {
  return request('/api/paas/plugin_detail', {
    method: 'POST',
    data: { data: { _id: id } },
  });
}

/**
 * 获取本地机器人列表
 * @param params getPluginList
 * @returns
 */
export async function getPluginList(
  data: unknown,
): Promise<ResponsePaginationData<RPAListResponseData[]>> {
  return request('/api/paas/plugin_list', {
    method: 'POST',
    data,
  });
}

/**
 * 查询机器人授权有效期信息列表
 * @param params getPluginList
 * @returns
 */
export async function getRPAAuthList(
  data: undefined,
): Promise<ResponsePaginationData<RPAAuthData[]>> {
  return request('/api/paas/query_rpa_auth_list', {
    method: 'POST',
    data: { data },
  });
}

/**
 * 获取企业发票信息
 * @param params getInvoiceInfo
 * @returns
 */
export async function getInvoiceInfo(
  data: unknown,
): Promise<ResponsePaginationData<RPAListResponseData[]>> {
  return request('/company/get_invoice_info', {
    method: 'POST',
    data: { data },
  });
}

/**
 * 获取本地机器人合同
 * @param params getPluginList
 * @returns
 */
export async function getMyPluginList(
  data: unknown,
): Promise<ResponsePaginationData<RPAListResponseData[]>> {
  return request('/api/paas/my_plugin_list', {
    method: 'POST',
    data: { data },
  });
}

/**
 * 创建机器人订购订单
 * @param params postOrderInfoRequest
 * @returns
 */
export async function postOrderInfoRequest(
  data: unknown,
): Promise<ResponseData<RPAListResponseData>> {
  return request('/order/rpa_order_create', {
    method: 'POST',
    data: {
      data,
    },
  });
}

/**
 * 获取订单详情信息
 * @param params getPaymentResult
 * @returns
 */
export async function getPaymentResult(id: number): Promise<ResponseData<RPAListResponseData>> {
  return request('/order/get_rpa_order_info', {
    method: 'POST',
    data: {
      data: { id },
    },
  });
}
