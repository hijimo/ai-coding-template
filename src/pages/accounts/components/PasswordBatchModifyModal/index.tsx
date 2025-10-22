import { forwardRef, useImperativeHandle, useMemo, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Form, Input, message, Modal, Typography } from 'antd';
import { batchResetPassword } from '@/services/account';
import type { AccountDetailData } from '@/types/account';

const { Text } = Typography;
export type PasswordBatchModifyModalRef = {
  open: (records: AccountDetailData[]) => void;
};

type PasswordBatchModifyModalProps = {
  onSuccess?: () => void;
};

const PasswordBatchModifyModal = forwardRef<
  PasswordBatchModifyModalRef,
  PasswordBatchModifyModalProps
>((props, ref) => {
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
        <Text strong>{head}</Text> 等 <Text strong>{count}</Text> 个账号批量修改密码。
      </div>
    );
  }, [records]);

  const { mutateAsync: mutateBatchReset, isPending: isLoading } = useMutation({
    mutationFn: (data: { ids: number[]; password: string }) => batchResetPassword(data),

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
    await mutateBatchReset({ ids, password: values.password });
  };

  const handleCancel = () => {
    setVisible(false);
    form.resetFields();
  };

  return (
    <Modal
      title="批量修改密码"
      open={visible}
      onOk={handleOk}
      onCancel={handleCancel}
      confirmLoading={isLoading}
    >
      {accountsPreviewText ? (
        <div style={{ marginBottom: 32 }}>
          <Text className="text-gary-900">{accountsPreviewText}</Text>
        </div>
      ) : // <Alert style={{ marginBottom: 32 }} message={accountsPreviewText} />
      null}
      <Form form={form} layout="horizontal" labelCol={{ span: 6 }} wrapperCol={{ span: 16 }}>
        <Form.Item
          label="密码"
          name="password"
          rules={[
            { required: true, message: '请输入密码' },
            { pattern: /^\S*$/, message: '密码不能包含空格' },
          ]}
        >
          <Input.Password />
        </Form.Item>
      </Form>
    </Modal>
  );
});

export default PasswordBatchModifyModal;
