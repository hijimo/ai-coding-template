import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Checkbox, Drawer, Empty, Input } from 'antd';
import type { ERPShopData } from '@/types/account';
import type { ERPShopSelectDrawerProps } from './interface';
import styles from './styles.module.css';

const { Search } = Input;

export const ERPShopSelectDrawer: React.FC<ERPShopSelectDrawerProps> = ({
  open,
  onClose,
  onSubmit,
  selectedData = [],
  allShopsData,
  multiple = true,
}) => {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedShops, setSelectedShops] = useState<ERPShopData[]>(selectedData);

  // 根据搜索关键词过滤数据
  const filteredShops = useMemo(() => {
    if (!searchKeyword.trim()) return allShopsData;

    const keyword = searchKeyword.toLowerCase();
    return allShopsData.filter(
      (shop) =>
        shop.shop_name.toLowerCase().includes(keyword) ||
        shop.shop_site.toLowerCase().includes(keyword) ||
        shop.shop_type.toLowerCase().includes(keyword),
    );
  }, [allShopsData, searchKeyword]);

  // 处理店铺选择
  const handleShopSelect = useCallback(
    (shop: ERPShopData, checked: boolean) => {
      if (multiple) {
        // 多选模式：添加或移除
        setSelectedShops((prev) => {
          if (checked) {
            return [...prev, shop];
          }
          return prev.filter((item) => item.shop_id !== shop.shop_id);
        });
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

  // 处理全选/取消全选
  const handleSelectAll = useCallback(
    (checked: boolean) => {
      if (checked) {
        // 只选择启用状态的店铺
        const enabledShops = filteredShops.filter((shop) => shop.enabled === 'true');
        setSelectedShops(enabledShops);
      } else {
        setSelectedShops([]);
      }
    },
    [filteredShops],
  );

  // 处理提交
  const handleSubmit = useCallback(() => {
    onSubmit(selectedShops);
    onClose();
  }, [selectedShops, onSubmit, onClose]);

  // 处理搜索
  const handleSearch = useCallback((value: string) => {
    setSearchKeyword(value);
  }, []);

  // 当抽屉打开时，重置选择状态
  useEffect(() => {
    if (open) {
      setSelectedShops(selectedData);
      setSearchKeyword('');
    }
  }, [open, selectedData]);

  // 获取启用状态的店铺
  const enabledShops = useMemo(() => {
    return filteredShops.filter((shop) => shop.enabled === 'true');
  }, [filteredShops]);

  // 检查是否全选（只考虑启用状态的店铺）
  const isAllSelected =
    enabledShops.length > 0 &&
    enabledShops.every((shop) =>
      selectedShops.some((selected) => selected.shop_id === shop.shop_id),
    );

  // 检查是否部分选择（只考虑启用状态的店铺）
  const isIndeterminate =
    enabledShops.some((shop) =>
      selectedShops.some((selected) => selected.shop_id === shop.shop_id),
    ) && !isAllSelected;

  return (
    <Drawer
      title="选择ERP店铺"
      open={open}
      onClose={onClose}
      width={800}
      className={styles.drawer || ''}
      footer={
        <div className={styles.footerSection}>
          <div className={styles.selectedCount}>
            已选择 {selectedShops.length}
            {multiple ? ' 个店铺' : '/1 个店铺'}
          </div>
          <div className={styles.buttonGroup}>
            <Button onClick={onClose}>关闭</Button>
            <Button type="primary" onClick={handleSubmit}>
              提交
            </Button>
          </div>
        </div>
      }
    >
      <div className={styles.drawerContent}>
        {/* 搜索区域 */}
        <div className={styles.searchSection}>
          <Search
            placeholder="搜索店铺名称、平台或类型"
            allowClear
            enterButton={<SearchOutlined />}
            onSearch={handleSearch}
            onChange={(e) => setSearchKeyword(e.target.value)}
            value={searchKeyword}
          />
        </div>

        {/* 内容区域 */}
        <div className={styles.contentSection}>
          {filteredShops.length === 0 ? (
            <div className={styles.emptyContainer}>
              <Empty description={searchKeyword ? '未找到匹配的店铺' : '暂无数据'} />
            </div>
          ) : (
            <>
              {/* 全选选项 - 仅多选模式显示 */}
              {multiple && (
                <div style={{ marginBottom: 16 }}>
                  <Checkbox
                    checked={isAllSelected}
                    indeterminate={isIndeterminate}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  >
                    全选 ({enabledShops.length} 个可选店铺
                    {filteredShops.length !== enabledShops.length &&
                      `, 共 ${filteredShops.length} 个店铺`}
                    )
                  </Checkbox>
                </div>
              )}

              {/* 店铺列表 */}
              <div className={styles.checkboxGrid}>
                {filteredShops.map((shop) => {
                  const isSelected = selectedShops.some(
                    (selected) => selected.shop_id === shop.shop_id,
                  );
                  const isDisabled = shop.enabled !== 'true';

                  return (
                    <div
                      key={shop.shop_id}
                      className={`${styles.checkboxItem} ${
                        isSelected ? styles.checkboxItemChecked : ''
                      } ${isDisabled ? styles.checkboxItemDisabled : ''}`}
                      onClick={() => !isDisabled && handleShopSelect(shop, !isSelected)}
                    >
                      <Checkbox
                        checked={isSelected}
                        disabled={isDisabled}
                        onChange={(e) => handleShopSelect(shop, e.target.checked)}
                        onClick={(e) => e.stopPropagation()}
                      />
                      <div className={styles.checkboxLabel}>
                        <div className={styles.shopName}>{shop.shop_name}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 数据统计信息 */}
              {allShopsData.length > 0 && (
                <div style={{ textAlign: 'center', marginTop: 16, color: '#999' }}>
                  共 {allShopsData.length} 个店铺
                  {allShopsData.length >= 2000 && ' (已达到2000条限制)'}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Drawer>
  );
};
