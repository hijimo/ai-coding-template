import request from '@/utils/dropletRequest';
import type { ResponseData2 } from '@/types';

/** 获取公司信息 GET /company/get_info */
export async function getCompanyInfo(): Promise<
  ResponseData2<{
    auth_type?: number;
    co_id?: number;
    co_name?: string;
    logo_url?: string;
    co_name_short?: string;
  }>
> {
  return request('/api/company/get_info', {
    method: 'GET',
  });
}
