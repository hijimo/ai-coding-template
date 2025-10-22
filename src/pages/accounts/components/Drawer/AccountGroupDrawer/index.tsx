import React, { forwardRef, useImperativeHandle } from 'react';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Button, Drawer, List, message, Popconfirm } from 'antd';
import {
  AccountGroupEditDrawer,
  type AccountGroupEditDrawerRef,
} from '@/pages/accounts/components/AccountGroupEditDrawer';
import { deleteAccountGroup, getAccountGroupList } from '@/services/account';
import type { AccountGroupData } from '@/types/account';
import styles from './index.module.css';

export type AccountGroupDrawerRef = {
  open: () => void;
};

type AccountGroupDrawerProps = {
  onSuccess?: () => void;
};

const AccountGroupDrawer = forwardRef<AccountGroupDrawerRef, AccountGroupDrawerProps>(
  ({ onSuccess }, ref) => {
    const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);
    const modalRef = React.useRef<AccountGroupEditDrawerRef>(null);

    const { data: groupList = [], refetch } = useQuery({
      queryKey: ['getAccountGroupList'],
      queryFn: () => getAccountGroupList(),
      select: (d) => d.result.data || [],
      enabled: isDrawerOpen,
    });

    const { mutate: deleteGroup, isPending: isDeleting } = useMutation({
      mutationFn: (id: number) => deleteAccountGroup(id),
      onSuccess: () => {
        message.success('删除分组成功');
        refetch();
        onSuccess?.();
      },
    });

    useImperativeHandle(ref, () => ({
      open: () => setIsDrawerOpen(true),
    }));

    const handleDrawerClose = () => {
      setIsDrawerOpen(false);
    };

    const handleAdd = () => {
      modalRef.current?.open();
    };

    const handleEdit = (group: AccountGroupData) => {
      // 将 AccountGroupData 转换为 AccountGroupInfo
      const groupInfo: AccountGroupData = {
        id: group.id,
        name: group.name,
        remark: group.remark || '', // AccountGroupData 中没有 remark 字段，使用空字符串
      };
      modalRef.current?.open(groupInfo);
    };

    const handleDelete = (id: number) => {
      deleteGroup(id);
    };

    const handleModalSuccess = () => {
      refetch();
      onSuccess?.();
    };

    return (
      <>
        <Drawer
          title="分组管理"
          open={isDrawerOpen}
          onClose={handleDrawerClose}
          width={800}
          extra={
            <Button type="link" icon={<PlusOutlined />} onClick={handleAdd}>
              新建分组
            </Button>
          }
        >
          <div className={styles.container}>
            <div className={styles.leftPanel}>
              <List
                dataSource={groupList}
                renderItem={(item) => (
                  <List.Item
                    actions={[
                      <EditOutlined
                        key="edit"
                        className={styles.editIcon}
                        onClick={() => handleEdit(item)}
                      />,
                      <Popconfirm
                        key="delete"
                        title="确定要删除该分组吗？"
                        onConfirm={() => handleDelete(item.id)}
                        okButtonProps={{ loading: isDeleting }}
                      >
                        <DeleteOutlined className={styles.deleteIcon} />
                      </Popconfirm>,
                    ]}
                  >
                    <span>{item.name || item.id}</span>
                  </List.Item>
                )}
              />
            </div>
          </div>
        </Drawer>

        <AccountGroupEditDrawer ref={modalRef} onSuccess={handleModalSuccess} />
      </>
    );
  },
);

export default AccountGroupDrawer;
