// @ts-nocheck

// 这公文件和 request.ts保持同步，仅 baseURl不同
// src/api/client.ts

import { message } from 'antd';
import axios from 'axios';
import cookies from 'js-cookie';
import { TOKEN_KEY } from '@/authProvider';
import { getUserInfoFromStorage } from '@/utils/userData';
import type { ResponseData } from '@/types';

const request = axios.create({
  baseURL: import.meta.env.VITE_DROPLET_API_BASE_URL,
  timeout: 10000,
});

type ErrorInfo = {
  name?: string;
  info?: ResponseData;
  response?: {
    status: number;
  };
  request?: unknown;
  config?: {
    url: string;
  };
};

const errorHandler = (error: ErrorInfo): void => {
  const noNotifyList: string[] = [];
  // 我们的 errorThrower 抛出的错误。
  if (error.name === 'BizError') {
    const errorInfo: ResponseData | undefined = error.info;
    if (errorInfo) {
      const { message: messageStr } = errorInfo;
      message.error(messageStr);
    }
  } else if (error.response) {
    // Axios 的错误
    // 请求成功发出且服务器也响应了状态码，但状态代码超出了 2xx 的范围
    // error.config.url
    if (error.config?.url && !noNotifyList.includes(error.config.url)) {
      message.error(`Response status:${error.response.status}`);
    }
  } else if (error.request) {
    // 请求已经成功发起，但没有收到响应
    // \`error.request\` 在浏览器中是 XMLHttpRequest 的实例，
    // 而在node.js中是 http.ClientRequest 的实例
    if (error.config?.url && !noNotifyList.includes(error.config.url)) {
      message.error('None response! Please retry.');
    }
  } else {
    // 发送请求时出了点问题
    message.error(error?.info?.message);
  }
};

request.interceptors.request.use((config) => {
  const authorization = localStorage.getItem(TOKEN_KEY);

  // Authorization: cookies.get('Authorization')!,
  //       'droplet-device-id': cookies.get('droplet-device-id')!,
  // const authorization = cookies.get('Authorization');
  const deviceId = cookies.get('droplet-device-id');

  const CoId = getUserInfoFromStorage()?.co_id;

  if (authorization) {
    config.headers.Authorization = authorization;
    config.headers.Coid = CoId;
    config.headers.Coid = 1;
  }
  if (deviceId) {
    config.headers['droplet-device-id'] = deviceId;
  }

  return config;
});

request.interceptors.response.use(
  (res) => {
    const { message: messageStr, code, result } = (res.data as unknown as ResponseData) || {};
    if (code !== 0) {
      if (code === 10001 || code === 10002) {
        window.location.href = import.meta.env.VITE_OACENTER_URL;
      }
      const error: ErrorInfo = new Error(messageStr);
      error.name = 'BizError';
      error.info = { code, message: `${messageStr}:${result}`, result };
      errorHandler(error);
      throw error; // 抛出自制的错误
    }
    return res.data;
  },
  (axiosError) => {
    const { code, message: messageStr, stack } = axiosError;
    const error: ErrorInfo = new Error(messageStr);
    error.name = code;
    error.info = { code, message: messageStr, result: stack };
    errorHandler(error);
    throw error; // 抛出自制的错误
  },
);

/**
 * 将分页参数转换为后端需要的格式
 * @param params 包含 pageNo, pageSize 和其他参数的对象
 * @returns 转换后的参数对象
 */
export const transformPaginationParams = <T extends Record<string, unknown>>(
  params: T & { pageNo: number; pageSize: number },
): Omit<T, 'pageNo' | 'pageSize'> & {
  search_info: {
    query: [];
    page_info: {
      page: number;
      page_size: number;
    };
    order_by?: {
      field: string;
      order: string;
    };
  };
} => {
  const { pageNo, pageSize, order_by, ...otherParams } = params;

  return {
    ...otherParams,
    search_info: {
      query: [],
      page_info: {
        page: pageNo,
        page_size: pageSize,
      },
      order_by,
    },
  };
};

export { request };
export default request;
