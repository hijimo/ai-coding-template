import { forwardRef, useImperativeHandle, useMemo, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Alert, Form, message, Modal, Typography } from 'antd';
import { AccountGroupSelect } from '@/components/DataSelect/AccountGroupSelect';
import { batchUpdateAccountGroup } from '@/services/account';
import type { AccountDetailData } from '@/types/account';

export type GroupBatchModifyModalRef = {
  open: (records: AccountDetailData[]) => void;
};

type GroupBatchModifyModalProps = {
  onSuccess?: () => void;
};

const { Text } = Typography;

const GroupBatchModifyModal = forwardRef<GroupBatchModifyModalRef, GroupBatchModifyModalProps>(
  (props, ref) => {
    const [visible, setVisible] = useState(false);
    const [records, setRecords] = useState<AccountDetailData[]>([]);
    const [form] = Form.useForm();

    const accountsPreviewText = useMemo(() => {
      const accounts = (records || []).map((r: AccountDetailData) => r?.account).filter(Boolean);
      const count = accounts.length;
      if (!count) return '';
      const head = accounts.slice(0, 3).join('、');

      return (
        <div style={{ marginBottom: 32 }}>
          你正在为
          <Text strong>{head}</Text> 等 <Text strong>{count}</Text> 个账号批量修改分组。
        </div>
      );
    }, [records]);
    const { mutateAsync: mutateBatchUpdate, isPending: isLoading } = useMutation({
      mutationFn: (data: { ids: number[]; group_id: number }) => batchUpdateAccountGroup(data),
      onSuccess: (d) => {
        if (d?.code === 0) {
          message.success('批量修改成功');
          props.onSuccess?.();
          setVisible(false);
          form.resetFields();
        }
      },
    });

    useImperativeHandle(ref, () => ({
      open: (list: AccountDetailData[]) => {
        setRecords(Array.isArray(list) ? list : []);
        setVisible(true);
        form.resetFields();
      },
    }));

    const handleOk = async () => {
      const values = await form.validateFields();
      const ids: number[] = (records || [])
        .map((item: AccountDetailData) => item?.id)
        .filter((id: number) => typeof id === 'number');
      if (!ids.length) {
        message.warning('未选择账号');
        return;
      }
      await mutateBatchUpdate({ ids, group_id: values.group_id });
    };

    const handleCancel = () => {
      setVisible(false);
      form.resetFields();
    };

    return (
      <Modal
        title="批量修改分组"
        open={visible}
        onOk={handleOk}
        onCancel={handleCancel}
        confirmLoading={isLoading}
      >
        {accountsPreviewText ? (
          <Alert style={{ marginBottom: 32 }} message={accountsPreviewText} />
        ) : null}
        <Form form={form} layout="horizontal" labelCol={{ span: 6 }} wrapperCol={{ span: 16 }}>
          <Form.Item
            label="选择分组"
            name="group_id"
            rules={[{ required: true, message: '请选择分组' }]}
          >
            <AccountGroupSelect />
          </Form.Item>
        </Form>
      </Modal>
    );
  },
);

export default GroupBatchModifyModal;
