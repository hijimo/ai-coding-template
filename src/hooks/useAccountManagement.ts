import { useQuery } from '@tanstack/react-query';
import { getMenuList } from '@/services/account';

export const useAccountMenuList = () => {
  const { data: accountMenuList, isLoading } = useQuery({
    queryKey: ['getMenuList'],
    queryFn: () => getMenuList(),
    select: (res) => res?.result?.menu_nodes || [],
  });

  return {
    accountMenuList,
    isLoading,
  };
};
