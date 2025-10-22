# SearchCard 组件

账号管理页面的搜索卡片组件，集成了平台分类导航、平台筛选、搜索和操作功能。

## 功能特性

- **平台分类导航**: 使用 TagGroup 组件展示平台分类选项
- **平台筛选**: 支持多选平台筛选，带图标展示
- **搜索功能**: 包含分组选择（使用 AccountGroupSelect 组件）、账号搜索、账号号筛选
- **操作按钮**: 批量导入、添加账号、分组管理
- **重置功能**: 一键重置所有筛选条件
- **表单管理**: 使用 Ant Design Form 统一管理表单状态

## 使用方法

```tsx
import SearchCard from './SearchCard';
import type { SearchFormData } from './SearchCard';

const MyComponent = () => {
  const [formData, setFormData] = useState<SearchFormData>({
    category: 'all',
    platforms: ['all'],
    groupId: null,
    searchKeyword: '',
    accountFilter: null,
  });

  const handleSearch = (newFormData: SearchFormData) => {
    setFormData(newFormData);
    // 执行搜索逻辑
  };

  return (
    <SearchCard
      formData={formData}
      categories={categories}
      platformOptions={platformOptions}
      onSearch={handleSearch}
      onMenuLoaded={() => console.log('菜单加载完成')}
      onAccountAddClick={() => console.log('添加账号')}
      onBatchImportClick={() => console.log('批量导入')}
      onGroupClick={() => console.log('分组管理')}
    />
  );
};
```

## Props

| 属性 | 类型 | 必填 | 说明 |
|------|------|------|------|
| formData | SearchFormData | 是 | 表单数据 |
| categories | TagGroupOption[] | 是 | 平台分类选项 |
| platformOptions | TagGroupOption[] | 是 | 平台选项 |
| onSearch | (formData: SearchFormData) => void | 是 | 搜索回调 |
| onMenuLoaded | () => void | 是 | 菜单加载完成回调 |
| onAccountAddClick | () => void | 是 | 添加账号点击回调 |
| onBatchImportClick | () => void | 是 | 批量导入点击回调 |
| onGroupClick | () => void | 是 | 分组管理点击回调 |

## 类型定义

```typescript
interface SearchFormData {
  category?: PlatformCategory;
  platforms?: string[];
  groupId?: number | null;
  searchKeyword?: string;
  accountFilter?: string | null;
}
```
