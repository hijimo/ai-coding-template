import { useMutation } from '@tanstack/react-query';
import { getAccountList, getAccountShopBind } from '@/services/account';

/**
 * 获取账号列表的 Hook
 * @returns 返回账号列表查询的 mutation 对象
 */
export const useGetAccountList = () => {
  return useMutation({
    mutationFn: getAccountList,
    onError: (error) => {
      console.error('获取账号列表失败:', error);
    },
  });
};
export const useAccountShopBind = () => {
  // return useMutation(
  //   (id: number) =>
  //     new Promise((resolve) =>
  //       resolve({
  //         code: 0,
  //         message: 'success',
  //         result: {
  //           list: [
  //             {
  //               shop_id: 1,
  //               shop_name: '店铺名称',
  //               platform_shop_name: '平台店铺名称',
  //             },
  //           ],
  //         },
  //       }),
  //     ),
  //   {},
  // );
  return useMutation({ mutationFn: (id: number) => getAccountShopBind({ id }) });
};
