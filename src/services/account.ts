import request from '@/utils/dropletRequest';
import type {
  AccountCreateData,
  AccountDetailData,
  AccountGroupData,
  MenuNodeData,
  OperationLogData,
} from '@/types/account';
import type {
  PaginationParams,
  ResponseData,
  ResponsePaginationData,
  ResponsePaginationData2,
} from '@/types';

// 账号列表查询参数
export type AccountListParams = {
  name?: string; // 账号简称（模糊查询）
  account?: string; // 账号（等量查询）
  phone?: string; // 绑定手机号（等量查询）
  shop_name?: string; // 店铺名称（模糊查询）
  p_menu_id?: number; // 平台类型（菜单）
  menu_id?: number; // 平台类型（菜单）
  group_id?: number; // 账号分组
  search_info?: {
    query: unknown[];
    page_info: {
      page: number;
      page_size: number;
    };
    order_by?: {
      field: string;
      order: 'asc' | 'desc';
    };
  };
};

/**
 * 批量导入账号信息
 * @param data 账号数据
 * @returns 响应结果
 */
export async function syncPasswordList(formData: FormData): Promise<ResponseData> {
  return request('/api/paas/import_account_info', {
    method: 'POST',
    data: formData,
  });
}

/**
 * 获取平台账号分类菜单
 * @returns 菜单列表
 */
export async function getMenuList(): Promise<ResponseData<{ menu_nodes: MenuNodeData[] }>> {
  return request('/api/paas/account_menu_list', {
    method: 'POST',
  });
}

/**
 * 获取账号列表
 * @param data 查询参数
 * @returns 账号列表
 */
export async function getAccountList(
  data: AccountListParams,
): Promise<ResponsePaginationData<AccountDetailData[]>> {
  return request('/api/paas/account_list', {
    method: 'POST',
    data: { data },
  });
}

/**
 * 获取账号分组列表
 * @returns 分组列表
 */
export async function getAccountGroupList(): Promise<ResponsePaginationData<AccountGroupData[]>> {
  return request('/api/paas/account_group_list', {
    method: 'POST',
  });
}

/**
 * 创建账号
 * @param data 账号信息
 * @returns 响应结果
 */
export async function createAccount(data: Partial<AccountDetailData>): Promise<ResponseData> {
  return request('/api/paas/create_account', {
    method: 'POST',
    data: { data },
  });
}

/**
 * 更新账号信息
 * @param data 账号信息
 * @returns 响应结果
 */
export async function updateAccount(data: Partial<AccountDetailData>): Promise<ResponseData> {
  return request('/api/paas/update_account', {
    method: 'POST',
    data: { data },
  });
}

/**
 * 删除账号
 * @param id 账号ID
 * @returns 响应结果
 */
export async function deleteAccount(id: number): Promise<ResponseData> {
  return request('/api/paas/remove_account_info', {
    method: 'POST',
    data: { id },
  });
}

/**
 * 批量验证账号
 * @param ids 账号ID列表
 * @returns 响应结果
 */
export async function batchVerifyAccount(ids: number[]): Promise<ResponseData> {
  return request('/api/paas/batch_verify_account', {
    method: 'POST',
    data: { ids },
  });
}

/**
 * 批量修改密码
 * @param data 修改参数
 * @returns 响应结果
 */
export async function batchResetPassword(data: {
  ids: number[];
  password: string;
}): Promise<ResponseData> {
  return request('/api/paas/batch_reset_account_password', {
    method: 'POST',
    data: { data },
  });
}

/**
 * 批量更新RPA云账号分组信息
 * @param data 更新参数
 * @returns 响应结果
 */
export async function batchUpdateAccountGroup(data: {
  ids: number[];
  group_id: number;
}): Promise<ResponseData> {
  return request('/api/paas/batch_update_account_group', {
    method: 'POST',
    data: { data },
  });
}

/**
 * 批量删除RPA云账号信息
 * @param data 删除参数
 * @returns 响应结果
 */
export async function batchDeleteAccount(ids: number[]): Promise<ResponseData> {
  return request('/api/paas/batch_delete_account', {
    method: 'POST',
    data: { data: { ids } },
  });
}

type AccountGroupInfoParams = {
  name: string;
  remark?: string;
  id?: number;
};
/**
 * 保存账号分组信息
 * @param body AccountGroupInfoParams
 * @returns
 */
export async function saveAccountGroupInfo(body: AccountGroupInfoParams): Promise<ResponseData> {
  return request('/api/paas/save_account_group_info', {
    method: 'POST',
    data: {
      data: body,
    },
  });
}
export async function getAccountOperateLog(
  body: PaginationParams & { account_id: string },
): Promise<ResponsePaginationData<OperationLogData[]>> {
  return request('/api/paas/account_log_list', {
    method: 'POST',
    data: {
      data: body,
    },
  });
}
export async function deleteAccountGroup(id: number): Promise<ResponseData> {
  return request('/api/paas/remove_account_group_info', {
    method: 'POST',
    data: {
      data: { id },
    },
  });
}

export async function AddOrUpdateAccountInfo(body: AccountCreateData): Promise<ResponseData> {
  return request('/api/paas/save_account_info', {
    method: 'POST',
    data: {
      data: body,
    },
  });
}
/**
 * 获取账号店铺绑定列表
 * @param data
 * @returns
 */
export async function getAccountShopBind(data: { id: number }): Promise<ResponsePaginationData2> {
  return request('/api/paas/query_account_shop_bind', {
    method: 'POST',
    data: { data },
  });
}
