/**
 * MSW 浏览器环境配置
 */

import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

/**
 * 创建 MSW Worker
 */
export const worker = setupWorker(...handlers);

/**
 * 启动 Mock 服务
 */
export const startMocking = async () => {
  if (typeof window === 'undefined') {
    return;
  }

  // 只在开发环境启用 Mock
  if (import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true') {
    try {
      await worker.start({
        onUnhandledRequest: 'bypass', // 对未处理的请求放行
        serviceWorker: {
          url: '/mockServiceWorker.js',
        },
      });
    } catch (error) {
      console.error('❌ MSW Mock 服务启动失败:', error);
    }
  }
};

/**
 * 停止 Mock 服务
 */
export const stopMocking = () => {
  if (typeof window !== 'undefined') {
    worker.stop();
  }
};
