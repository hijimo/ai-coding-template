import React, { useState } from 'react';
import { Button, Form, message, Space } from 'antd';
import { AccountTreeSelect } from './AccountTreeSelect';

/**
 * AccountTreeSelect 使用示例
 */
export const AccountTreeSelectExample: React.FC = () => {
  const [form] = Form.useForm();
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);

  // 处理选择变化
  const handleChange = (value: string | string[]) => {
    const accounts = Array.isArray(value) ? value : [value];
    setSelectedAccounts(accounts);
    console.log('选中的账号:', accounts);
  };

  // 处理错误
  const handleError = (error: Error) => {
    message.error(`获取账号列表失败: ${error.message}`);
  };

  // 提交表单
  const handleSubmit = () => {
    form.validateFields().then((values) => {
      console.log('表单数据:', values);
      message.success('提交成功');
    });
  };

  return (
    <div style={{ padding: 24 }}>
      <h3>账号树选择组件示例</h3>

      <Form form={form} layout="vertical">
        <Form.Item
          label="单选账号"
          name="singleAccount"
          rules={[{ required: true, message: '请选择账号' }]}
        >
          <AccountTreeSelect
            placeholder="请选择单个账号"
            onError={handleError}
            onChange={handleChange}
          />
        </Form.Item>

        <Form.Item
          label="多选账号"
          name="multipleAccounts"
          rules={[{ required: true, message: '请至少选择一个账号' }]}
        >
          <AccountTreeSelect
            multiple
            placeholder="请选择多个账号"
            onError={handleError}
            onChange={handleChange}
          />
        </Form.Item>

        <Form.Item label="使用 ID 作为值" name="accountIds">
          <AccountTreeSelect valueKey="id" placeholder="使用账号 ID 作为值" onError={handleError} />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" onClick={handleSubmit}>
              提交
            </Button>
            <Button onClick={() => form.resetFields()}>重置</Button>
          </Space>
        </Form.Item>
      </Form>

      <div style={{ marginTop: 16 }}>
        <h4>当前选中的账号:</h4>
        <pre>{JSON.stringify(selectedAccounts, null, 2)}</pre>
      </div>
    </div>
  );
};
