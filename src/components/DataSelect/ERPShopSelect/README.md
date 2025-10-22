# ERP店铺选择组件

## 重构说明

已将数据加载逻辑从 `ERPShopSelectDrawer` 移动到 `ERPShopSelect` 组件中，实现了以下优化：

### 主要变更

1. **数据加载前置**：在 `ERPShopSelect` 组件中使用 `useInfiniteQuery` 自动获取所有店铺数据
2. **数据完整性保证**：只有当所有数据加载完成后，才允许打开选择抽屉
3. **性能优化**：增大页面大小（50条/页）减少请求次数
4. **用户体验提升**：
   - 加载状态显示
   - 禁用状态直到数据准备完成
   - 清晰的加载提示文本

### 组件职责分离

- **ERPShopSelect**：负责数据获取、状态管理、用户交互入口
- **ERPShopSelectDrawer**：负责数据展示、搜索过滤、选择操作

### 使用方式

```tsx
<ERPShopSelect
  value={selectedShopIds}
  onDataChange={(shops) => console.log('选择的店铺数据:', shops)}
  onChange={(ids, shops) => console.log('选择的ID:', ids)}
  placeholder="请选择ERP店铺"
/>
```

### 特性

- ✅ 自动分页加载所有数据（最多2000条）
- ✅ 数据缓存（5分钟）
- ✅ 搜索过滤功能
- ✅ 全选/取消全选
- ✅ 多选支持
- ✅ 禁用状态处理
- ✅ 加载状态提示
