# 用户数据管理系统

## 概述

本系统提供了一个完整的用户数据管理解决方案，在每个页面打开时自动获取用户信息和公司信息，并将其保存到localStorage中。

## 核心组件

### 1. useUserData Hook

位置：`src/hooks/useUserData.ts`

这是核心的数据管理Hook，负责：

- 自动获取用户信息和公司信息
- 将数据保存到localStorage
- 提供数据刷新和清除功能
- 处理加载状态和错误状态

### 2. UserDataProvider Context

位置：`src/contexts/user-data.tsx`

提供全局的用户数据状态管理，包含：

- `UserDataProvider`: Context提供者组件
- `useUserDataContext`: 获取用户数据的Hook

### 3. 工具函数

位置：`src/utils/userData.ts`

提供便捷的工具函数：

- `getUserInfoFromStorage`: 从localStorage获取用户信息
- `getCompanyInfoFromStorage`: 从localStorage获取公司信息
- `hasPermission`: 检查用户权限
- `getUserDisplayName`: 获取用户显示名称
- `getCompanyDisplayName`: 获取公司显示名称

## 使用方法

### 1. 在组件中使用用户数据

```tsx
import React from 'react';
import { useUserDataContext } from '@/contexts/user-data';

const MyComponent: React.FC = () => {
  const { userInfo, companyInfo, loading, error } = useUserDataContext();

  if (loading) {
    return <div>加载中...</div>;
  }

  if (error) {
    return <div>错误: {error}</div>;
  }

  return (
    <div>
      <h1>欢迎, {userInfo?.u_name}</h1>
      <p>公司: {companyInfo?.co_name}</p>
    </div>
  );
};
```

### 2. 检查用户权限

```tsx
import { hasPermission } from '@/utils/userData';
import { useUserDataContext } from '@/contexts/user-data';

const ProtectedComponent: React.FC = () => {
  const { userInfo } = useUserDataContext();
  
  if (!hasPermission(1, userInfo)) {
    return <div>您没有权限访问此功能</div>;
  }

  return <div>受保护的内容</div>;
};
```

### 3. 手动刷新用户数据

```tsx
import { useUserDataContext } from '@/contexts/user-data';

const RefreshButton: React.FC = () => {
  const { refreshUserData } = useUserDataContext();

  const handleRefresh = async () => {
    await refreshUserData();
  };

  return <button onClick={handleRefresh}>刷新用户数据</button>;
};
```

### 4. 在非组件中使用用户数据

```tsx
import { getUserInfoFromStorage, getCompanyInfoFromStorage } from '@/utils/userData';

// 在API请求中使用用户信息
const makeApiRequest = () => {
  const userInfo = getUserInfoFromStorage();
  const companyInfo = getCompanyInfoFromStorage();
  
  // 使用用户信息进行API请求
  console.log('当前用户:', userInfo?.u_name);
  console.log('当前公司:', companyInfo?.co_name);
};
```

## 数据结构

### UserInfo 类型

```typescript
interface UserInfo {
  co_id?: number;        // 公司ID
  co_name?: string;      // 公司名称
  permission?: number[]; // 权限列表
  u_id?: number;         // 用户ID
  u_name?: string;       // 用户名称
}
```

### CompanyInfo 类型

```typescript
interface CompanyInfo {
  auth_type?: number;      // 认证类型
  co_id?: number;          // 公司ID
  co_name?: string;        // 公司名称
  logo_url?: string;       // 公司Logo URL
  co_name_short?: string;  // 公司简称
}
```

## 集成说明

系统已经集成到应用的以下位置：

1. **App.tsx**: `UserDataProvider`包装在`Authenticated`组件内部，确保只有认证用户才会获取数据
2. **Header组件**: 显示用户名称、公司名称和Logo
3. **设备页面**: 示例展示如何在页面组件中使用用户数据

## 特性

- ✅ 自动获取和缓存用户数据
- ✅ localStorage持久化存储
- ✅ 错误处理和重试机制
- ✅ 加载状态管理
- ✅ TypeScript类型支持
- ✅ 权限检查工具函数
- ✅ 全局状态管理
- ✅ 性能优化（缓存机制）

## 注意事项

1. 用户数据只在用户认证通过后才会获取
2. 数据会自动保存到localStorage，页面刷新后仍然可用
3. 如果API请求失败，会使用缓存的数据
4. 用户登出时会自动清除所有用户数据
5. 所有组件都必须在`UserDataProvider`内部才能使用`useUserDataContext`
