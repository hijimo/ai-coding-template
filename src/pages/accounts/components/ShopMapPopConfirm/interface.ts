import { ReactNode } from 'react';

export interface ShopMapPopConfirmProps {
  children?: ReactNode;
  id: number;
  onDataLoaded?: (data: any) => void;
}

export interface ShopMapPopConfirmRef {
  show: (id: number) => void;
}
