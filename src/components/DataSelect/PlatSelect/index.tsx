import React, { useCallback, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { SelectProps } from 'antd';
import { Cascader } from 'antd';
import _last from 'lodash-es/last';
import { ShopTypeMenuIdMap } from '@/enums';
import { getMenuList } from '@/services/account';
import type { MenuNodeData } from '@/types';
import { DisplayRender, OptionRender } from './components';

// const supportAutoBindPlat = [ShopTypeMenuIdMap.Pinduoduo];
export const supportAutoBindPlat: Array<number> = [];
export const noShopTypeList: Array<number> = [
  ShopTypeMenuIdMap.JUSHUITAN,
  ShopTypeMenuIdMap.EJINGLING,
  ShopTypeMenuIdMap.KUAIMA,
];
export const multipleShopTypeList: Array<number> = [
  ShopTypeMenuIdMap.SHEIN,
  ShopTypeMenuIdMap.TemuSM,
  ShopTypeMenuIdMap.TEMU,
];

export const isSupportAutoBindPlat = (menu_ids: number[]) => {
  return supportAutoBindPlat.includes(_last(menu_ids) as number);
};
export const isNoShopTypePlat = (menu_ids: number[]) => {
  return noShopTypeList.includes(_last(menu_ids) as number);
};
export const isMultipleShopTypePlat = (menu_ids: number[]) => {
  return multipleShopTypeList.includes(_last(menu_ids) as number);
};

export type PlatSelectProps = Omit<
  SelectProps,
  'loading' | 'options' | 'children' | 'optionRender'
>;

/**
 * 平台选择组件
 */
const PlatSelect: React.FC<PlatSelectProps> = ({ ...otherProps }) => {
  const { data, isFetching } = useQuery({
    queryKey: ['getMenuList'],
    queryFn: () => getMenuList(),
    select: (d) => d.result?.menu_nodes || [],
    staleTime: 60 * 1000,
  });

  const options = useMemo(() => {
    return data;
  }, [data]);

  const displayRender = useCallback((labels: string[], selectedOptions?: MenuNodeData[]) => {
    return <DisplayRender labels={labels} selectedOptions={selectedOptions} />;
  }, []);

  const optionRender = useCallback((option: MenuNodeData) => {
    return <OptionRender option={option} />;
  }, []);

  return (
    <Cascader
      fieldNames={
        {
          label: 'name' as keyof MenuNodeData,
          value: 'id' as keyof MenuNodeData,
          children: 'child_nodes' as keyof MenuNodeData,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } as any
      }
      options={options || []}
      loading={isFetching}
      placeholder="选择平台类型"
      displayRender={displayRender}
      optionRender={optionRender}
      {...otherProps}
    />
  );
};

PlatSelect.displayName = 'PlatSelect';

export default PlatSelect;
