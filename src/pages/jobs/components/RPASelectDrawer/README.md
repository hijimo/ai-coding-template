# RPA选择抽屉组件

## 概述

RPASelectDrawer 是一个用于选择机器人的抽屉组件，支持搜索、分页和多选功能。

## 组件结构

- `RPASelectDrawer/index.tsx` - 主抽屉组件
- `RPASelectDrawer/RPAList.tsx` - RPA列表子组件
- `@/components/ListItem/RPACard` - RPA卡片组件

## 使用方法

### 基本用法

```tsx
import React, { useState } from 'react';
import { Button } from 'antd';
import RPASelectDrawer from './components/RPASelectDrawer';
import type { RPAListResponseData } from '@/types/rpa';

const MyComponent = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedRPAs, setSelectedRPAs] = useState<RPAListResponseData[]>([]);

  const handleSelectConfirm = (rpas: RPAListResponseData[]) => {
    setSelectedRPAs(rpas);
    setDrawerOpen(false);
    console.log('选择的机器人:', rpas);
  };

  return (
    <div>
      <Button onClick={() => setDrawerOpen(true)}>
        选择机器人
      </Button>
      
      <RPASelectDrawer
        open={drawerOpen}
        defaultSelectedIds={selectedRPAs.map(rpa => rpa._id)}
        onSelectConfirm={handleSelectConfirm}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
};
```

## Props

### RPASelectDrawer Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| defaultSelectedIds | string[] | 是 | - | 默认选中的RPA ID列表 |
| onSelectConfirm | (selectedData: RPAListResponseData[]) => void | 是 | - | 确认选择回调 |
| onClose | () => void | 否 | - | 关闭回调 |
| ...DrawerProps | DrawerProps | 否 | - | Ant Design Drawer的其他属性 |

### RPACard Props

| 属性 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| data | RPAListResponseData | 是 | - | RPA数据 |
| checkable | boolean | 否 | false | 是否可选择 |
| checked | boolean | 否 | false | 是否已选中 |
| onCheckedChange | (checked: boolean, data: RPAListResponseData) => void | 否 | - | 选择状态变化回调 |
| ...CardProps | CardProps | 否 | - | Ant Design Card的其他属性 |

## 功能特性

1. **搜索功能** - 支持按机器人名称搜索
2. **分页功能** - 支持分页加载，可配置每页数量
3. **多选功能** - 支持跨页面保持选择状态
4. **响应式布局** - 自适应不同屏幕尺寸
5. **加载状态** - 显示数据加载状态
6. **错误处理** - 优雅处理API错误

## 数据管理

组件使用 `@tanstack/react-query` 进行数据管理：

- 自动缓存查询结果
- 支持后台数据更新
- 优化网络请求性能

## API接口

组件调用 `services/rpa.ts` 中的 `getMyPluginList` 接口：

```typescript
// 接口参数
{
  data: {
    page: number;        // 页码
    pageSize: number;    // 每页数量
    name_cn?: string;    // 搜索关键词
    state: 2;           // 固定参数
  }
}
```

## 样式定制

RPACard 组件支持CSS模块化样式，可以通过修改 `styles.module.css` 来自定义样式：

- `.rpaCard` - 卡片基础样式
- `.checked` - 选中状态样式
- `.checkboxWrapper` - 复选框容器样式
- `.footer` - 底部信息样式

## 注意事项

1. 确保项目已安装 `@tanstack/react-query` 依赖
2. 确保 `services/rpa.ts` 中的 `getMyPluginList` 接口可用
3. 组件依赖 `dayjs` 进行日期格式化
4. 需要正确配置 TypeScript 类型定义
