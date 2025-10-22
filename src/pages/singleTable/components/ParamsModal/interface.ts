// import type { StoreValue } from 'rc-filed-form/lib/interface';
import type { ModalProps } from 'antd';
import type { DynamicFormField } from '@/types';

/**
 * ParamsModal 组件的 Props 接口
 */
export type ParamsModalProps = Omit<ModalProps, 'onOk'> & {
  /**
   * 模式：运行或保存
   */
  readonly mode: 'run' | 'save';
  /**
   * 确认回调函数
   */
  readonly onOk?: (values: unknown, rpaId?: string) => void;
};

/**
 * ParamsModal 打开参数接口
 */
export type ParamsModalOpenParams = {
  /**
   * 动态表单数据
   */
  readonly jsonData?: Record<string, DynamicFormField>;
  /**
   * 选项配置
   */
  readonly opts?: {
    /**
     * 提示信息
     */
    readonly hint?: string;
    /**
     * 机器人id
     */
    readonly rpaId?: string;
    /**
     * 默认值
     */
    readonly initialValues?: Record<string, unknown>;
  };
};

/**
 * ParamsModal 实例方法接口
 */
export type ParamsModalRef = {
  /**
   * 打开弹窗
   */
  open: (params: ParamsModalOpenParams) => void;
};
