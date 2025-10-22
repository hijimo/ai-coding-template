/**
 * 日志抽屉组件类型定义
 */

export type LogsDrawerProps = {
  /** 成功回调 */
  onSuccess?: () => void;
};

export type LogsDrawerRef = {
  /** 打开抽屉 */
  open: (execId?: number) => void;
  /** 关闭抽屉 */
  close: () => void;
};
