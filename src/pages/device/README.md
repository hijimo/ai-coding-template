# 设备管理页面

## 功能特性

- ✅ 使用 `@tanstack/react-query` 进行数据获取和缓存
- ✅ 支持分页功能，默认每页 20 条记录
- ✅ 支持设备类型筛选（Windows、Android、iOS、Linux）
- ✅ 支持按最后使用者筛选
- ✅ 支持按设备状态筛选（在线/离线）
- ✅ 响应式卡片布局
- ✅ 设备状态实时显示
- ✅ 错误处理和加载状态

## 技术实现

### 数据获取

- 使用自定义 Hook `useDeviceList` 封装 React Query
- 支持查询参数缓存和自动重新验证
- 缓存时间：5分钟内不重新请求，30分钟后清理缓存

### 分页参数

- `pageNo`: 当前页码
- `pageSize`: 每页大小（可选：10、20、50、100）

### 筛选参数

- `category`: 设备类型
- `author`: 最后使用者
- `status`: 设备状态

## 文件结构

```
src/pages/device/
├── index.tsx           # 主页面组件
├── mock.ts            # Mock 数据
├── style.style.ts     # 样式定义
├── components/        # 页面组件
│   ├── StandardFormRow/
│   └── TagSelect/
└── README.md          # 文档
```

## API 接口

### 获取设备列表

- **接口**: `POST /api/device/list`
- **参数格式**:

```typescript
{
  data: {
    search_info: {
      page_info: {
        page: number;
        page_size: number;
      }
    }
  },
  // 其他筛选参数
  category?: string;
  author?: string;
  status?: string;
}
```

### 响应格式

```typescript
{
  code: number;
  message: string;
  result: {
    list: Device[];
    page_info: {
      total: number;
      page: number;
      page_size: number;
    } | null;
  }
}
```

## 使用说明

1. 页面加载时自动获取第一页数据
2. 使用筛选条件时会重置到第一页
3. 分页变化时保持当前筛选条件
4. 支持快速跳转和每页大小调整
5. 网络错误时显示友好的错误提示
