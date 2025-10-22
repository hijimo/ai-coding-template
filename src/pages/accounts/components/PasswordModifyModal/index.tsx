import React, { forwardRef, useImperativeHandle, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Form, Input, message, Modal } from 'antd';
import { AddOrUpdateAccountInfo } from '@/services/account';
import type { AccountCreateData, AccountDetailData } from '@/types';

export type PasswordModifyModalRef = {
  open: (record?: AccountDetailData) => void;
};

type PasswordModifyModalProps = {
  onSuccess?: () => void;
};

const PasswordModifyModal = forwardRef<PasswordModifyModalRef, PasswordModifyModalProps>(
  (props, ref) => {
    const [visible, setVisible] = useState(false);
    const [currentRecord, setCurrentRecord] = useState<AccountDetailData | undefined>(undefined);
    const [form] = Form.useForm();

    // 数据上传
    const { mutate: postAccountInfoMutate, isPending: isPostAccountInfoLoading } = useMutation({
      mutationFn: (RsaKey: AccountCreateData) => AddOrUpdateAccountInfo(RsaKey),
      onSuccess: (d) => {
        if (d.code === 0) {
          props.onSuccess?.();
          setVisible(false);
          form.resetFields();
          message.success('密码修改成功！');
        }
      },
    });

    useImperativeHandle(ref, () => ({
      open: (record) => {
        setVisible(true);
        setCurrentRecord(record);
        form.setFieldsValue({
          account: record?.account,
        });
      },
    }));

    const handleOk = async () => {
      const values = await form.validateFields();
      const submitData = {
        ...currentRecord,
        ...values,
      };
      postAccountInfoMutate(submitData);
    };

    const handleCancel = () => {
      setVisible(false);
      form.resetFields();
    };

    return (
      <Modal
        title="修改密码"
        open={visible}
        onOk={handleOk}
        onCancel={handleCancel}
        confirmLoading={isPostAccountInfoLoading}
      >
        <Form form={form} layout="horizontal" labelCol={{ span: 6 }} wrapperCol={{ span: 16 }}>
          <Form.Item label="账号" name="account">
            <Input disabled />
          </Form.Item>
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
  },
);

export default PasswordModifyModal;
