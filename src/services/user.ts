import request from '@/utils/dropletRequest';
import type { ResponseData, ResponseData2 } from '@/types';

export async function getUserInfo(): Promise<
  ResponseData2<{
    user_info?: {
      co_id?: number;
      co_name?: string;
      permission?: number[];
      u_id?: number;
      u_name?: string;
    };
  }>
> {
  return request('/api/user/info', {
    method: 'GET',
  });
}

type AuthLoginOption = { headers: { UsercenterAuthorization: string } };
export async function getAuthLogin(options: AuthLoginOption): Promise<
  ResponseData<{
    token?: string;
  }>
> {
  return request('/api/auth/login', {
    method: 'GET',
    ...(options || {}),
  });
}
