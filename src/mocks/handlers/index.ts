/**
 * MSW Mock 处理器汇总
 */

import { jobHandlers } from './job';

/**
 * 所有 Mock 处理器
 */
export const handlers = [
  ...jobHandlers,
  // 可以在这里添加其他模块的处理器
  // ...deviceHandlers,
  // ...userHandlers,
];
