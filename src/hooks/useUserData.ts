import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getCompanyInfo } from '@/services/company';
import { getUserInfo } from '@/services/user';
import type { CompanyInfo, CompanyInfoResponse, UserInfo, UserInfoResponse } from '@/types/user';

// 重新导出类型，供其他模块使用
export type { CompanyInfo, UserInfo } from '@/types/user';

// 存储键名常量
const USER_INFO_KEY = 'user_info';
const COMPANY_INFO_KEY = 'company_info';

// Query Keys
const QUERY_KEYS = {
  USER_INFO: ['userInfo'] as const,
  COMPANY_INFO: ['companyInfo'] as const,
};

/**
 * 从localStorage获取缓存的用户信息
 */
const getCachedUserInfo = (): UserInfo | null => {
  try {
    const cached = localStorage.getItem(USER_INFO_KEY);
    return cached ? JSON.parse(cached) : null;
  } catch {
    return null;
  }
};

/**
 * 从localStorage获取缓存的公司信息
 */
const getCachedCompanyInfo = (): CompanyInfo | null => {
  try {
    const cached = localStorage.getItem(COMPANY_INFO_KEY);
    return cached ? JSON.parse(cached) : null;
  } catch {
    return null;
  }
};

/**
 * 保存用户信息到localStorage
 */
const saveUserInfo = (data: UserInfo) => {
  try {
    localStorage.setItem(USER_INFO_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('保存用户信息失败:', err);
  }
};

/**
 * 保存公司信息到localStorage
 */
const saveCompanyInfo = (data: CompanyInfo) => {
  try {
    localStorage.setItem(COMPANY_INFO_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('保存公司信息失败:', err);
  }
};

/**
 * 获取用户信息的查询函数
 */
const fetchUserInfo = async (): Promise<UserInfo> => {
  const response = (await getUserInfo()) as UserInfoResponse;
  if (response.code === 0 && response.result?.user_info) {
    const userInfo = response.result.user_info;
    saveUserInfo(userInfo);
    return userInfo;
  }
  throw new Error(response.message || '获取用户信息失败');
};

/**
 * 获取公司信息的查询函数
 */
const fetchCompanyInfo = async (): Promise<CompanyInfo> => {
  const response = (await getCompanyInfo()) as CompanyInfoResponse;
  if (response.code === 0 && response.result) {
    const companyInfo = response.result;
    saveCompanyInfo(companyInfo);
    return companyInfo;
  }
  throw new Error(response.message || '获取公司信息失败');
};

/**
 * 用户数据管理Hook
 * 使用 react-query 进行数据获取和缓存管理
 */
export const useUserData = () => {
  const queryClient = useQueryClient();

  // 获取用户信息
  const {
    data: userInfo,
    isLoading: userLoading,
    error: userError,
    refetch: refetchUserInfo,
  } = useQuery({
    queryKey: QUERY_KEYS.USER_INFO,
    queryFn: fetchUserInfo,
    initialData: getCachedUserInfo,
    staleTime: 5 * 60 * 1000, // 5分钟内不重新获取
    gcTime: 10 * 60 * 1000, // 10分钟后清除缓存

    retryDelay: 1000,
    refetchOnMount: false, // 避免组件挂载时重复请求
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  // 获取公司信息
  const {
    data: companyInfo,
    isLoading: companyLoading,
    error: companyError,
    refetch: refetchCompanyInfo,
  } = useQuery({
    queryKey: QUERY_KEYS.COMPANY_INFO,
    queryFn: fetchCompanyInfo,
    initialData: getCachedCompanyInfo,
    staleTime: 5 * 60 * 1000, // 5分钟内不重新获取
    gcTime: 10 * 60 * 1000, // 10分钟后清除缓存

    retryDelay: 1000,
    refetchOnMount: false, // 避免组件挂载时重复请求
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  // 刷新用户数据
  const refreshUserData = async () => {
    await Promise.all([refetchUserInfo(), refetchCompanyInfo()]);
  };

  // 清除用户数据
  const clearUserData = () => {
    localStorage.removeItem(USER_INFO_KEY);
    localStorage.removeItem(COMPANY_INFO_KEY);
    queryClient.removeQueries({ queryKey: QUERY_KEYS.USER_INFO });
    queryClient.removeQueries({ queryKey: QUERY_KEYS.COMPANY_INFO });
  };

  return {
    userInfo: userInfo || null,
    companyInfo: companyInfo || null,
    loading: userLoading || companyLoading,
    error: userError?.message || companyError?.message || null,
    refreshUserData,
    clearUserData,
  };
};
