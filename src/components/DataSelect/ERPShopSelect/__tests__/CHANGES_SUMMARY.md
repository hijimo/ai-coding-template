# ERPShopSelect 单选模式行为调整总结

## 变更日期

2025年10月16日

## 变更内容

### 修改前的行为

在单选模式（`multiple={false}`）下：

- 用户点击店铺后，抽屉会立即自动关闭
- 选择会立即提交，无需点击"提交"按钮

### 修改后的行为

在单选模式（`multiple={false}`）下：

- 用户点击店铺后，抽屉**不会**自动关闭
- 用户可以在抽屉中切换选择不同的店铺
- 需要点击"提交"按钮才能确认选择并关闭抽屉
- 点击"关闭"按钮会取消选择

### 优势

1. **一致性**：单选和多选模式的交互行为保持一致
2. **容错性**：用户可以在提交前更改选择，避免误操作
3. **可预测性**：用户明确知道何时选择会被提交

## 修改的文件

### 1. ERPShopSelectDrawer.tsx

**位置**: `src/components/DataSelect/ERPShopSelect/ERPShopSelectDrawer.tsx`

**修改内容**:

```typescript
// 修改前
const handleShopSelect = useCallback(
  (shop: ERPShopData, checked: boolean) => {
    if (multiple) {
      // 多选逻辑...
    } else {
      // 单选模式：直接设置或清空
      if (checked) {
        setSelectedShops([shop]);
        // 立即提交并关闭
        onSubmit([shop]);
        onClose();
      } else {
        setSelectedShops([]);
      }
    }
  },
  [multiple, onSubmit, onClose],
);

// 修改后
const handleShopSelect = useCallback(
  (shop: ERPShopData, checked: boolean) => {
    if (multiple) {
      // 多选逻辑...
    } else {
      // 单选模式：直接设置或清空，不自动关闭抽屉
      if (checked) {
        setSelectedShops([shop]);
      } else {
        setSelectedShops([]);
      }
    }
  },
  [multiple],
);
```

### 2. ERPShopSelect.stories.tsx

**位置**: `src/components/DataSelect/ERPShopSelect/ERPShopSelect.stories.tsx`

**修改内容**:

- 更新了单选模式测试说明
- 移除了"点击店铺后抽屉自动关闭"的描述
- 添加了"需要点击'提交'按钮确认选择"的说明

### 3. MANUAL_TEST_GUIDE.md

**位置**: `src/components/DataSelect/ERPShopSelect/__tests__/MANUAL_TEST_GUIDE.md`

**修改内容**:

- 更新了测试用例 2：从"点击店铺后抽屉自动关闭"改为"需要点击提交按钮确认选择"
- 更新了测试用例 3：调整了测试步骤以反映新行为
- 更新了测试用例 4：添加了点击提交按钮的步骤

## 测试验证

### 手动测试步骤

1. 启动 Storybook: `npm run storybook`
2. 导航到 `DataSelect/ERPShopSelect`
3. 选择 "SingleSelect" story
4. 执行以下测试：
   - 点击 Select 打开抽屉
   - 点击一个店铺，验证抽屉不关闭
   - 点击另一个店铺，验证选择被替换
   - 点击"提交"按钮，验证抽屉关闭且选择被提交
   - 再次打开抽屉，点击店铺后点击"关闭"，验证选择未被提交

### 自动化测试

创建了新的测试文件：`single-select-behavior.test.tsx`

测试覆盖：

- ✅ 单选模式下点击店铺后抽屉不自动关闭
- ✅ 单选模式下需要点击提交按钮才能确认选择
- ✅ 单选模式下可以切换选择不同的店铺
- ✅ 单选模式下点击关闭按钮不会提交选择

## 影响范围

### 受影响的组件

- `ERPShopSelect` - 主组件
- `ERPShopSelectDrawer` - 抽屉组件

### 使用该组件的页面

需要通知使用 `ERPShopSelect` 组件并设置 `multiple={false}` 的所有页面：

- 用户交互行为已改变
- 需要更新相关的用户文档或培训材料

## 向后兼容性

### 破坏性变更

⚠️ **是** - 这是一个破坏性变更

**原因**：

- 单选模式的用户交互行为发生了变化
- 之前依赖"点击即提交"行为的代码可能需要调整

### 迁移指南

如果您的代码依赖于单选模式的自动提交行为：

1. **无需代码修改**：组件 API 没有变化，只是交互行为改变
2. **用户培训**：需要告知用户现在需要点击"提交"按钮
3. **测试更新**：更新相关的 E2E 测试以包含点击"提交"按钮的步骤

## 后续工作

- [ ] 更新用户文档
- [ ] 通知相关团队成员
- [ ] 在发布说明中标注此变更
- [ ] 考虑是否需要添加配置选项以支持旧行为（如果有强烈需求）

## 审核人员

- 开发者：Kiro AI
- 审核者：待定
- 批准者：待定
