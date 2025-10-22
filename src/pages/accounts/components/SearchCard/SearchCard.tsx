import React, { useCallback, useMemo, useState } from 'react';
import {
  DownOutlined,
  ImportOutlined,
  PlusOutlined,
  SearchOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { Button, Card, Col, Divider, Dropdown, Form, Input, Row, Space } from 'antd';
import type { MenuProps } from 'antd';
import classNames from 'classnames';
import type { MenuClickEventHandler } from 'rc-menu/lib/interface';
import { AccountGroupSelect } from '@/components/DataSelect/AccountGroupSelect';
import TagGroup from '@/components/TagGroup';
import { useAccountMenuList } from '@/hooks/useAccountManagement';
import styles from './index.module.css';
import type { SearchCardProps, SearchFormData } from './interface';

const items: MenuProps['items'] = [
  {
    label: '搜账号',
    key: '搜账号',
  },
  {
    label: '搜名称',
    key: '搜名称',
  },
];

const allItemOption = {
  label: '全部',
  value: -1,
};
const SearchCard: React.FC<SearchCardProps> = ({
  onSearch,
  // onMenuLoaded,
  onAccountAddClick,
  onBatchImportClick,
  onGroupClick,
}) => {
  const [searchType, setSearchType] = useState<string>('搜账号');
  const [form] = Form.useForm<SearchFormData>();
  const [loading, setLoading] = useState<boolean>(false);
  const [firstMenuValue, setFirstMenuValue] = useState<number>(allItemOption.value);

  const { accountMenuList } = useAccountMenuList();

  const firstMenuOptions = useMemo(() => {
    if (accountMenuList) {
      return [allItemOption].concat(
        accountMenuList.map((item) => ({
          label: item.name,
          value: item.id,
        })),
      );
    }

    return [allItemOption];
  }, [accountMenuList]);

  const secondMenuOptions = useMemo(() => {
    if (accountMenuList) {
      return [allItemOption].concat(
        (accountMenuList.find((item) => item.id === firstMenuValue)?.child_nodes || []).map(
          (it) => ({
            label: it.name,
            value: it.id,
          }),
        ),
      );
    }

    return [allItemOption];
  }, [accountMenuList, firstMenuValue]);

  const handleMenuClick: MenuClickEventHandler = useCallback((e) => {
    setSearchType(e.key);
    e.domEvent.stopPropagation();
    e.domEvent.preventDefault();
    return false;
  }, []);
  const handleSearchIconClick: React.MouseEventHandler<HTMLDivElement> = useCallback((e) => {
    e.stopPropagation();
    e.preventDefault();
    return false;
  }, []);
  const menuProps = {
    items,
    onClick: handleMenuClick,
  };

  // 事件处理
  const handleCategoryChange = useCallback(
    (value: number | number[]) => {
      setFirstMenuValue(value as number);

      setTimeout(() => {
        form.submit();
      }, 100);
    },
    [form],
  );
  const handleLazySubmitForm = useCallback(() => {
    setTimeout(() => {
      form.submit();
    }, 100);
  }, [form]);

  const handleClear = (): void => {
    form.submit();
  };
  const handleSubmit = useCallback((): void => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
    form.submit();
  }, [form]);

  const handleFinish = useCallback(
    (v: SearchFormData) => {
      const postData = v;
      if (searchType === '搜账号' && v.shop_name) {
        postData.account = v.shop_name;
        delete postData.shop_name;
      }
      onSearch?.(postData);
    },
    [onSearch, searchType],
  );

  return (
    <Card className={styles.searchCard} variant="borderless">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{ p_menu_id: allItemOption.value, menu_id: allItemOption.value }}
      >
        {/* 平台分类导航 */}
        <Form.Item name="p_menu_id" label="分类">
          <TagGroup options={firstMenuOptions} onChange={handleCategoryChange} cmp="Radio" />
        </Form.Item>
        <Form.Item name="menu_id" label="平台" className="!mb-0">
          <TagGroup options={secondMenuOptions} onChange={handleLazySubmitForm} cmp="Radio" />
        </Form.Item>

        <Divider />
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8} lg={6}>
            <Form.Item name="group_id" className="!mb-0">
              <AccountGroupSelect
                allowClear
                onChange={handleLazySubmitForm}
                placeholder="选择分组"
                className="w-full"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6}>
            <Form.Item name="shop_name" className="!mb-0">
              <Input
                placeholder="账号搜索"
                prefix={<SearchOutlined />}
                className={classNames('w-full', styles.searchInput)}
                allowClear
                onClear={handleClear}
                addonAfter={
                  <Button
                    type="primary"
                    className={classNames(styles.button, '')}
                    onClick={handleSubmit}
                    loading={loading}
                    iconPosition="end"
                    icon={
                      <Dropdown menu={menuProps}>
                        <DownOutlined
                          onClick={handleSearchIconClick}
                          className={styles.searchIcon}
                        />
                      </Dropdown>
                    }
                  >
                    {searchType}
                  </Button>
                }
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} md={8} lg={12}>
            <Space wrap className="w-full justify-end">
              <Button type="primary" icon={<PlusOutlined />} onClick={onAccountAddClick}>
                添加账号
              </Button>
              <Button icon={<ImportOutlined />} onClick={onBatchImportClick}>
                批量导入
              </Button>
              <Button icon={<SettingOutlined />} onClick={onGroupClick}>
                分组管理
              </Button>
            </Space>
          </Col>
        </Row>
      </Form>
    </Card>
  );
};

export default SearchCard;
