import { create } from 'zustand';
import { type AccountListParams } from '@/services/account';

type AccountStoreProps = {
  tableParams: AccountListParams | undefined;
  setTableParams: (tableParams: AccountListParams) => void;
};

export const useAccountStore = create<AccountStoreProps>((set) => ({
  tableParams: undefined,
  setTableParams: (tableParams: AccountListParams) => set({ tableParams }),
}));
