import React, { forwardRef, useCallback, useImperativeHandle, useState } from 'react';
import { Button, Drawer, Form, Input } from 'antd';
import { useAccountGroupMutation } from '@/hooks/useAccountGroupMutation';
import type { AccountGroupData } from '@/types/account';
import type {
  AccountGroupDrawerProps,
  AccountGroupDrawerRef,
  AccountGroupFormData,
} from './interface';
import styles from './styles.module.css';

const { TextArea } = Input;

const AccountGroupDrawer = forwardRef<AccountGroupDrawerRef, AccountGroupDrawerProps>(
  ({ onSuccess, ...drawerProps }, ref) => {
    const [visible, setVisible] = useState(false);
    const [form] = Form.useForm<AccountGroupFormData>();
    const [editingGroup, setEditingGroup] = useState<{ id?: number; name?: string } | null>(null);

    // 使用 react-query mutation 处理保存逻辑
    const mutation = useAccountGroupMutation();
    const { saveAccountGroupAsync } = mutation;
    const loading = false; // 临时修复，需要根据实际 mutation 状态调整

    const handleOpen = useCallback(
      (group?: AccountGroupData) => {
        setEditingGroup(group || null);
        setVisible(true);

        // 如果是编辑模式，填充表单数据
        if (group) {
          form.setFieldsValue({
            name: group.name || '',
            remark: group.remark || '',
          });
        } else {
          form.resetFields();
        }
      },
      [form],
    );

    const handleHide = useCallback(() => {
      setVisible(false);
      setEditingGroup(null);
      form.resetFields();
    }, [form]);

    const handleSubmit = useCallback(async () => {
      try {
        const values = await form.validateFields();

        const submitData = {
          name: values.name,
          remark: values.remark || '',
          ...(editingGroup?.id && { id: editingGroup.id }),
        };

        // 使用 react-query mutation 处理保存
        await saveAccountGroupAsync(submitData);
        handleHide();
        onSuccess?.();
      } catch (error) {
        // 表单验证失败，不需要额外处理
        console.error('表单验证失败:', error);
      }
    }, [form, editingGroup, saveAccountGroupAsync, handleHide, onSuccess]);

    useImperativeHandle(
      ref,
      () => ({
        open: handleOpen as (group?: { id?: number; name?: string }) => void,
        hide: handleHide,
      }),
      [handleOpen, handleHide],
    );

    return (
      <Drawer
        {...drawerProps}
        open={visible}
        onClose={handleHide}
        title={editingGroup ? '编辑分组' : '新建分组'}
        width={480}
        footer={
          <div className={styles.footer}>
            <Button onClick={handleHide} disabled={loading} data-testid="cancel-button">
              取消
            </Button>
            <Button
              type="primary"
              onClick={handleSubmit}
              loading={loading}
              data-testid="submit-button"
            >
              {editingGroup ? '更新' : '创建'}
            </Button>
          </div>
        }
      >
        <Form form={form} layout="vertical" className={styles.form}>
          <Form.Item
            label="分组名称"
            name="name"
            rules={[
              { required: true, message: '请输入分组名称' },
              { max: 50, message: '分组名称不能超过50个字符' },
            ]}
          >
            <Input placeholder="请输入分组名称" data-testid="name-input" />
          </Form.Item>

          <Form.Item
            label="备注"
            name="remark"
            rules={[{ max: 200, message: '备注不能超过200个字符' }]}
          >
            <TextArea
              placeholder="请输入备注信息（可选）"
              rows={4}
              showCount
              maxLength={200}
              data-testid="remark-input"
            />
          </Form.Item>
        </Form>
      </Drawer>
    );
  },
);

AccountGroupDrawer.displayName = 'AccountGroupDrawer';

export default AccountGroupDrawer;
