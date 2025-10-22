import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { EyeOutlined } from '@ant-design/icons';
import { useMutation } from '@tanstack/react-query';
import { Button, Drawer, Form, Input, message } from 'antd';
import { AccountGroupSelect } from '@/components/DataSelect/AccountGroupSelect';
import { ERPShopSelect } from '@/components/DataSelect/ERPShopSelect';
import PlatSelect, {
  isMultipleShopTypePlat,
  isNoShopTypePlat,
} from '@/components/DataSelect/PlatSelect';
import { ClientEnumSelect } from '@/components/EnumSelect/ClientEnumSelect';
import ShopMapPopConfirm from '@/pages/accounts/components/ShopMapPopConfirm';
import { AccountShopType, AccountShopTypeDesc, PasswordPolicy, ShopType } from '@/enums';
// import { RsaEncrypt } from '@/utils/RsaEncrypt';
import { AddOrUpdateAccountInfo } from '@/services/account';
import type { AccountCreateData, AccountDetailData, ERPShopData } from '@/types';

export type AccountCreateDrawerRef = {
  open: (data?: AccountDetailData) => void;
  close: () => void;
  onSuccess?: () => void;
};

// 添加类型定义
type ShopInfo = {
  shop_id: string;
  shop_name: string;
  shop_type: string;
};

type FormValues = {
  menu_ids: number[];
  shop_info?: ShopInfo;
  shop_id?: number;
  shop_ids?: number[];
  shop_name?: string;
  account_shop_type?: number;
  account?: string;
  password?: string;
  phone?: string;
  group_id?: number;
  remark?: string;
  [key: string]: unknown;
};

type AccountOptions = {
  id: number;
  menu_id: number;
  account: string;
  password: string;
  phone: string;
  group_id: number;
  remark: string;
  shop_id: number | null;
  shop_name: string;
  shop_type: number;
  policy_type: number;
  shop_ids?: number[];
  account_shop_type?: number;
};

const AccountCreateDrawer = forwardRef<AccountCreateDrawerRef, { onSuccess?: () => void }>(
  (props: { onSuccess?: () => void }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [form] = Form.useForm();
    const [currentId, setCurrentId] = useState(0);
    const isEdit = currentId !== 0;

    const shopDataRef = useRef<ERPShopData[]>([]);

    // 数据上传
    const { mutate: postAccountInfoMutate, isPending: isPostAccountInfoLoading } = useMutation({
      mutationFn: (params: AccountCreateData) => AddOrUpdateAccountInfo(params),
      onSuccess: (d) => {
        if (d.code === 0) {
          props.onSuccess?.();
          setIsOpen(false);
          form.resetFields();
          message.success(isEdit ? '编辑成功' : '添加成功');
        } else {
          message.error(d.result as string);
        }
      },
    });

    useImperativeHandle(ref, () => ({
      open: (data?: AccountDetailData) => {
        setCurrentId(data?.id || 0);

        if (data) {
          const { account_shop_type, shop_type, menu_id_path, ...restData } = data;

          // 计算账号店铺类型
          let computedAccountShopType = account_shop_type;
          if ([undefined, null, 0].includes(account_shop_type)) {
            computedAccountShopType =
              shop_type === ShopType.Custom ? AccountShopType.None : AccountShopType.Single;
          }

          const formValues = {
            account_shop_type: computedAccountShopType,
            ...restData,
            menu_ids: menu_id_path,
          };
          setIsOpen(true);
          // 先打开抽屉，然后设置表单值，避免在关闭状态下设置导致问题

          setTimeout(() => {
            form.setFieldsValue(formValues);
          }, 100);
          setTimeout(() => {
            form.setFieldsValue(formValues);
          }, 1000);
        } else {
          setIsOpen(true);
          setTimeout(() => {
            form.setFieldsValue({
              policy_type: PasswordPolicy.Shared,
            });
          }, 100);
        }
      },
      close: () => {
        setIsOpen(false);
        form.resetFields();
      },
    }));

    const handleSubmit = (values: FormValues) => {
      const { menu_ids, shop_id, shop_ids, shop_name, account_shop_type, ...restValues } = values;

      const options: Partial<AccountOptions> = {
        ...restValues,
        account_shop_type,
        menu_id: menu_ids[menu_ids.length - 1],
      };
      if (currentId) {
        options.id = currentId;
      }

      // 兼容旧逻辑
      if (account_shop_type === AccountShopType.None) {
        options.shop_id = null;
        options.shop_name = shop_name;
        options.shop_type = ShopType.Custom;
      } else if (account_shop_type === AccountShopType.Multiple) {
        options.shop_id = 0;
        options.shop_ids = shop_ids;
        options.shop_type = ShopType.Erp;
        if (shopDataRef.current.length) {
          options.shop_name = shop_ids
            ?.map((shop_id2: number) => {
              const shop = shopDataRef.current.find((item) => item.shop_id === shop_id2);
              return shop?.shop_name || '';
            })
            ?.slice(0, 1)
            ?.join(',');
        }
      } else {
        options.shop_id = Array.isArray(shop_id) ? shop_id[0] : shop_id;
        options.shop_ids = null;
        options.shop_name = '';
        options.shop_type = ShopType.Erp;
        if (shopDataRef.current.length) {
          const shop = shopDataRef.current.find(
            (item: ERPShopData) => item.shop_id === options.shop_id,
          );
          if (shop) {
            options.shop_name = shop.shop_name;
          }
        }
      }

      postAccountInfoMutate(options as AccountCreateData);
    };

    const renderShopItemElement = ({
      getFieldValue,
    }: {
      getFieldValue: (name: string) => React.ReactNode;
    }) => {
      const shopType = getFieldValue('account_shop_type');
      const isNoShopType = shopType === AccountShopType.None;
      const isMultipleShop = shopType === AccountShopType.Multiple;
      const isSingleShop = shopType === AccountShopType.Single;

      const handleShopDataChange = (data: ERPShopData[]) => {
        shopDataRef.current = data || [];
      };

      const shopMapPopConfirm =
        isEdit && (!!form.getFieldValue('shop_id') || form.getFieldValue('shop_ids')?.length > 0);

      return (
        <>
          {/* 无店铺模式 - 显示名称输入框 */}
          <Form.Item
            labelCol={{ span: 6 }}
            wrapperCol={{ span: 16 }}
            label="显示名称"
            required={isNoShopType}
            name="shop_name"
            hidden={!isNoShopType}
            rules={[{ required: isNoShopType, message: '请输入店铺名称' }]}
          >
            <Input placeholder="请输入店铺名称" />
          </Form.Item>

          {/* 单店铺模式 - 单选店铺 */}
          <div style={{ position: 'relative' }}>
            <Form.Item
              label="店铺名称"
              labelCol={{ span: 6 }}
              wrapperCol={{ span: 16 }}
              required={isSingleShop}
              name="shop_id"
              hidden={!isSingleShop}
              rules={[{ required: isSingleShop, message: '请选择店铺名称' }]}
            >
              <ERPShopSelect
                style={shopMapPopConfirm && isSingleShop ? { width: '90%' } : undefined}
                onDataChange={handleShopDataChange}
              />
            </Form.Item>

            {shopMapPopConfirm && isSingleShop && (
              <ShopMapPopConfirm id={currentId}>
                <EyeOutlined
                  style={{ position: 'absolute', right: 80, top: 12, fontSize: 18, opacity: 0.5 }}
                />
              </ShopMapPopConfirm>
            )}
          </div>

          {/* 多店铺模式 - 多选店铺 */}
          <div style={{ position: 'relative' }}>
            <Form.Item
              label="店铺名称"
              labelCol={{ span: 6 }}
              wrapperCol={{ span: 16 }}
              required={isMultipleShop}
              name="shop_ids"
              hidden={!isMultipleShop}
              rules={[{ required: isMultipleShop, message: '请选择店铺名称' }]}
            >
              <ERPShopSelect
                style={shopMapPopConfirm && isMultipleShop ? { width: '90%' } : undefined}
                multiple
                onDataChange={handleShopDataChange}
              />
            </Form.Item>

            {shopMapPopConfirm && isMultipleShop && (
              <ShopMapPopConfirm id={currentId}>
                <EyeOutlined
                  style={{ position: 'absolute', right: 80, top: 12, fontSize: 18, opacity: 0.5 }}
                />
              </ShopMapPopConfirm>
            )}
          </div>
        </>
      );
    };

    const handlePlatChange = (menu_ids?: number[]) => {
      // 编辑模式下不清空店铺字段，避免覆盖已有数据

      form.setFieldsValue({
        shop_id: undefined,
        shop_ids: undefined,
        shop_name: undefined,
      });

      if (!menu_ids) {
        form.setFieldsValue({
          account_shop_type: AccountShopType.Single,
        });
        return;
      }
      const isNoShopType = isNoShopTypePlat(menu_ids);
      if (isNoShopType) {
        form.setFieldsValue({
          account_shop_type: AccountShopType.None,
        });
        return;
      }
      const isMultipleShopType = isMultipleShopTypePlat(menu_ids);

      if (isMultipleShopType) {
        form.setFieldsValue({
          account_shop_type: AccountShopType.Multiple,
        });
        return;
      }
      form.setFieldsValue({
        account_shop_type: AccountShopType.Single,
      });
    };

    return (
      <Drawer
        title={isEdit ? '账号编辑' : '账号添加'}
        open={isOpen}
        onClose={() => setIsOpen(false)}
        width={800}
        destroyOnHidden
        bodyStyle={{ padding: '24px 0' }}
      >
        <Form
          form={form}
          layout="horizontal"
          labelCol={{ span: 6 }}
          initialValues={{
            account_shop_type: AccountShopType.Single,
          }}
          wrapperCol={{ span: 16 }}
          requiredMark
          preserve={false}
          onFinish={handleSubmit}
          onFinishFailed={(errorInfo) => {
            message.error(errorInfo.errorFields?.[0]?.errors?.[0]);
          }}
        >
          <Form.Item
            label="平台类型"
            name="menu_ids"
            rules={[{ required: true, message: '请选择平台类型' }]}
          >
            <PlatSelect onChange={handlePlatChange} />
          </Form.Item>

          <Form.Item
            rules={[{ required: true, message: '请选择店铺类型' }]}
            tooltip={{
              color: 'white',
              placement: 'rightTop',
              title: (
                <ul
                  style={{
                    padding: '12px 0',
                    listStyle: 'inside',
                    color: '#333',
                    fontSize: 12,
                  }}
                >
                  <li style={{ marginBottom: 8 }}>
                    单店铺：如果您的账号需要绑定ERP中的一个店铺，请选择单店铺
                  </li>
                  <li style={{ marginBottom: 8 }}>
                    多店铺：如果您的账号需要绑定ERP中的多个店铺，请选择多店铺
                  </li>
                  <li>无店铺：如果您的账号不需要绑定店铺，请选择无店铺</li>
                </ul>
              ),
            }}
            label="店铺类型"
            name="account_shop_type"
          >
            <ClientEnumSelect data={AccountShopTypeDesc} placeholder="请选择店铺类型" />
          </Form.Item>
          <Form.Item noStyle dependencies={['account_shop_type', 'menu_ids']}>
            {({ getFieldValue }) => renderShopItemElement({ getFieldValue })}
          </Form.Item>

          <Form.Item
            label="登录账号"
            name="account"
            rules={[{ required: true, message: '请输入平台登录账号' }]}
          >
            <Input
              placeholder="请输入登录账号"
              onBeforeInput={(e) => {
                if (e.data?.includes(' ')) {
                  e.preventDefault();
                }
              }}
              onChange={(e) => {
                const value = e.target.value.replace(/\s/g, '');
                form.setFieldValue('account', value);
              }}
            />
          </Form.Item>

          {currentId ? null : (
            <Form.Item
              label="登录密码"
              name="password"
              rules={[{ required: true, message: '请输入平台登录密码' }]}
            >
              <Input.Password
                onBeforeInput={(e) => {
                  if (e.data?.includes(' ')) {
                    e.preventDefault();
                  }
                }}
                onChange={(e) => {
                  const value = e.target.value.replace(/\s/g, '');
                  form.setFieldValue('password', value);
                }}
                placeholder="请输入登录密码"
              />
            </Form.Item>
          )}

          <Form.Item label="店铺验证手机" name="phone">
            <Input placeholder="机器人自动接收店铺验证码(当前仅支持拼多多账单机器人)" />
          </Form.Item>

          <Form.Item label="所属分组" name="group_id">
            <AccountGroupSelect />
          </Form.Item>

          <Form.Item hidden name="policy_type">
            <Input />
          </Form.Item>

          <Form.Item label="备注" name="remark">
            <Input.TextArea rows={4} placeholder="请输入备注信息" />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 6, span: 16 }}>
            <Button
              size="large"
              type="primary"
              htmlType="submit"
              className="mt-15 w-full"
              loading={isPostAccountInfoLoading}
            >
              提交
            </Button>
          </Form.Item>
        </Form>
      </Drawer>
    );
  },
);

export default AccountCreateDrawer;
