import { forwardRef, useEffect, useState } from 'react';
import { Popconfirm } from 'antd';
import { useAccountShopBind } from '@/hooks/services/account';
import ShopMapTable from '../ShopMapTable';
import type { ShopMapPopConfirmProps, ShopMapPopConfirmRef } from './interface';

const ShopMapPopConfirm = forwardRef<ShopMapPopConfirmRef, ShopMapPopConfirmProps>((props) => {
  const { children, id } = props;
  const [visible, setVisible] = useState(false);

  const {
    mutateAsync: mutateAccountShopBind,
    data: shopBindData,
    isPending,
  } = useAccountShopBind();

  useEffect(() => {
    if (visible) {
      mutateAccountShopBind(id);
    }
  }, [id, visible, mutateAccountShopBind]);
  return (
    <Popconfirm
      open={visible}
      onOpenChange={setVisible}
      title={
        <div
          style={{
            maxHeight: 600,
            minWidth: 400,
            maxWidth: 800,
            overflowY: 'auto',
          }}
        >
          <ShopMapTable dataSource={shopBindData?.result?.list || []} loading={isPending} />
        </div>
      }
      icon={false}
      okButtonProps={{
        style: { display: 'none' },
      }}
      cancelText="关闭"
    >
      {children}
    </Popconfirm>
  );
});

export default ShopMapPopConfirm;
