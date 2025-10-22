# 账号管理页面

## 功能概述

账号管理页面提供了完整的账号管理功能，包括账号的查看、筛选、搜索和批量操作。

## 主要功能

### 1. 平台分类筛选

- 全部分类（默认选中）
- 国内电商后台
- 跨境电商平台
- ERP
- 支付平台
- 推广平台
- 电商前台
- 其他平台

### 2. 平台筛选

- 使用TagGroup组件实现多选筛选
- 支持图标+文本显示模式
- 默认选中"全部平台"

### 3. 搜索和筛选

- 分组选择下拉框
- 账号搜索输入框
- 账号号筛选下拉框
- 批量导入、添加账号、分组管理按钮

### 4. 批量操作

- 批量验证账号
- 批量修改密码
- 批量修改分组
- 批量删除账号
- 选中状态显示和取消选择

### 5. 数据表格

- 平台信息（含图标和ERP标签）
- 账号信息
- 店铺名称
- 标签分组
- 操作按钮（编辑、删除）

## 技术实现

### 组件结构

- `AccountManagement`: 主页面组件
- `useAccountManagement`: 自定义Hook，管理状态和业务逻辑
- `usePlatformCategories`: 平台分类Hook

### 状态管理

- 使用React Query进行服务端状态管理
- 使用useState管理本地状态
- 统一的筛选参数管理

### 类型定义

- `AccountDetailData`: 账号详情数据类型
- `PlatformCategory`: 平台分类类型
- `AccountFilterParams`: 筛选参数类型
- `BatchOperationType`: 批量操作类型

### API集成

- `getAccountList`: 获取账号列表
- `getAccountGroupList`: 获取账号分组列表
- `getMenuList`: 获取平台菜单列表
- 批量操作相关API

## 使用方式

```tsx
import { AccountManagement } from '@/pages/accounts';

// 在路由中使用
<Route path="/accounts" element={<AccountManagement />} />
```

## 样式特点

- 使用Tailwind CSS进行样式管理
- 蓝色主题色调
- 响应式布局设计
- 清晰的层级结构
- 直观的交互反馈


