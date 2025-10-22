import type { AccountListParams } from '@/services/account';

export type SearchFormData = AccountListParams;

export type SearchCardProps = {
  // 事件回调
  onSearch: (formData: SearchFormData) => void;
  onMenuLoaded?: () => void;
  onAccountAddClick: () => void;
  onBatchImportClick: () => void;
  onGroupClick: () => void;
};
