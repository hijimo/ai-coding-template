import type { AuthProvider } from '@refinedev/core';
import { message } from 'antd';
import {
  COMPANY_INFO_KEY,
  getCompanyInfoFromStorage,
  getUserInfoFromStorage,
  USER_INFO_KEY,
} from '@/utils/userData';
import { getCompanyInfo } from '@/services/company';
import { getAuthLogin, getUserInfo } from '@/services/user';

export const TOKEN_KEY = 'token';

export const authProvider: AuthProvider = {
  login: async () => {
    // 登录行为（如触发 SSO 跳转），你可以忽略它
    return { success: true };
  },
  logout: async () => {
    // 清除所有认证相关的数据
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_INFO_KEY);
    localStorage.removeItem(COMPANY_INFO_KEY);

    window.location.href = import.meta.env.VITE_OACENTER_URL;
    return {
      success: true,
      redirectTo: '/login',
    };
  },
  check: async () => {
    // get token by url params
    const urlParams = new URLSearchParams(window.location.search);
    const urlToken = urlParams.get('token');

    if (urlToken) {
      const resp = await getAuthLogin({ headers: { UsercenterAuthorization: urlToken } });

      if (resp.code === 0) {
        localStorage.setItem(TOKEN_KEY, resp.result.token);
        window.location.href = '/jobs';
      } else {
        message.error(`登录失败: ${resp.message}${resp.result}`);
      }
    }

    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      window.location.href = import.meta.env.VITE_OACENTER_URL;
      return {
        authenticated: false,
      };
    }

    // 检查是否已有用户数据缓存
    let userInfo = getUserInfoFromStorage();
    let companyInfo = getCompanyInfoFromStorage();

    // 如果没有缓存数据，尝试获取
    if (!userInfo || !companyInfo) {
      try {
        // 并行获取用户信息和公司信息
        const [userResponse, companyResponse] = await Promise.all([
          getUserInfo(),
          getCompanyInfo(),
        ]);
        if (userResponse?.code === 0 && userResponse?.result?.user_info) {
          userInfo = userResponse.result.user_info;
          localStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo));
        }

        // 处理公司信息
        if (companyResponse?.code === 0 && companyResponse?.result) {
          companyInfo = companyResponse.result;
          localStorage.setItem(COMPANY_INFO_KEY, JSON.stringify(companyInfo));
        }
      } catch (error) {
        console.error('获取用户数据失败:', error);
        // 即使获取用户数据失败，如果有 token 也认为是已认证状态
        // 用户数据可以在后续使用时重新获取
      }
    }

    return {
      authenticated: true,
    };
  },
  getPermissions: async () => null,
  getIdentity: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      return {
        id: 1,
        name: 'John Doe',
        avatar: 'https://i.pravatar.cc/300',
      };
    }
    return null;
  },
  onError: async (error) => {
    if (error?.status === 401) {
      return { logout: true };
    }
    return { error };
  },
};
