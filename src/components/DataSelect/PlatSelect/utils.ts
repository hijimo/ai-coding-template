import _last from 'lodash-es/last';

const supportAutoBindPlat: number[] = [];

/**
 * 检查是否支持自动绑定平台
 */
export const isSupportAutoBindPlat = (menu_ids: number[]) => {
  return supportAutoBindPlat.includes(_last(menu_ids) as number);
};
