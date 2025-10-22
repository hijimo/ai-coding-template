import React, { createContext, useContext, type ReactNode } from 'react';
import { useUserData, type CompanyInfo, type UserInfo } from '@/hooks/useUserData';

// Context类型定义
type UserDataContextType = {
  userInfo: UserInfo | null;
  companyInfo: CompanyInfo | null;
  loading: boolean;
  error: string | null;
  refreshUserData: () => Promise<void>;
  clearUserData: () => void;
};

// 创建Context
const UserDataContext = createContext<UserDataContextType | undefined>(undefined);

// Provider组件Props
type UserDataProviderProps = {
  children: ReactNode;
};

/**
 * 用户数据Context Provider
 * 为整个应用提供用户信息和公司信息的全局状态管理
 */
export const UserDataProvider: React.FC<UserDataProviderProps> = ({ children }) => {
  const userData = useUserData();

  return <UserDataContext.Provider value={userData}>{children}</UserDataContext.Provider>;
};

/**
 * 使用用户数据的Hook
 * 在组件中使用此Hook来获取用户信息和公司信息
 */
export const useUserDataContext = (): UserDataContextType => {
  const context = useContext(UserDataContext);
  if (context === undefined) {
    throw new Error('useUserDataContext must be used within a UserDataProvider');
  }
  return context;
};
