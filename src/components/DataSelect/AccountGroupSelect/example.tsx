import React, { useState, useRef } from 'react';
import { Form, Button, Space, Card, Typography } from 'antd';
import { AccountGroupSelect } from './index';
import type { AccountGroupSelectRef } from './interface';

const { Title, Paragraph } = Typography;

/**
 * AccountGroupSelect 使用示例
 */
const AccountGroupSelectExample: React.FC = () => {
  const [form] = Form.useForm();
  const [selectedValue, setSelectedValue] = useState<number | undefined>();
  const [selectedValues, setSelectedValues] = useState<number[]>([]);
  const selectRef = useRef<AccountGroupSelectRef>(null);

  const handleRefresh = (): void => {
    selectRef.current?.refresh();
  };

  const handleFormSubmit = (values: unknown) => {
    console.log('表单提交:', values);
  };

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <Title level={2}>AccountGroupSelect 使用示例</Title>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* 基础用法 */}
        <Card title="基础用法" size="small">
          <Space direction="vertical" style={{ width: '100%' }}>
            <AccountGroupSelect
              placeholder="请选择账号分组"
              value={selectedValue}
              onChange={setSelectedValue}
            />
            <div>当前选择的值: {selectedValue || '未选择'}</div>
          </Space>
        </Card>

        {/* 多选模式 */}
        <Card title="多选模式" size="small">
          <Space direction="vertical" style={{ width: '100%' }}>
            <AccountGroupSelect
              mode="multiple"
              placeholder="请选择账号分组（可多选）"
              value={selectedValues}
              onChange={setSelectedValues}
            />
            <div>
              当前选择的值: {selectedValues.length > 0 ? selectedValues.join(', ') : '未选择'}
            </div>
          </Space>
        </Card>

        {/* 在表单中使用 */}
        <Card title="在表单中使用" size="small">
          <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
            <Form.Item
              label="账号分组"
              name="group"
              rules={[{ required: true, message: '请选择账号分组' }]}
            >
              <AccountGroupSelect placeholder="请选择账号分组" />
            </Form.Item>
            <Form.Item
              label="多个分组"
              name="groups"
              rules={[{ required: true, message: '请选择至少一个分组' }]}
            >
              <AccountGroupSelect mode="multiple" placeholder="请选择多个分组" />
            </Form.Item>
            <Form.Item>
              <Space>
                <Button type="primary" htmlType="submit">
                  提交表单
                </Button>
                <Button onClick={() => form.resetFields()}>重置表单</Button>
              </Space>
            </Form.Item>
          </Form>
        </Card>

        {/* 使用 ref 控制 */}
        <Card title="使用 ref 控制" size="small">
          <Space direction="vertical" style={{ width: '100%' }}>
            <AccountGroupSelect
              ref={selectRef}
              placeholder="请选择账号分组"
              onRefresh={() => console.log('数据刷新回调')}
            />
            <Space>
              <Button onClick={handleRefresh}>手动刷新数据</Button>
              <Button onClick={() => setSelectedValue(undefined)}>清空选择</Button>
            </Space>
          </Space>
        </Card>

        {/* 自定义配置 */}
        <Card title="自定义配置" size="small">
          <Space direction="vertical" style={{ width: '100%' }}>
            <AccountGroupSelect
              placeholder="请选择账号分组"
              showAddButton
              addButtonText="新建分组"
              disabled={false}
              allowClear
            />
            <AccountGroupSelect
              placeholder="请选择账号分组（无添加按钮）"
              showAddButton={false}
              disabled={false}
              allowClear
            />
          </Space>
        </Card>

        {/* 禁用状态 */}
        <Card title="禁用状态" size="small">
          <AccountGroupSelect placeholder="请选择账号分组" disabled value={1} />
        </Card>
      </Space>

      <Card title="使用说明" size="small" style={{ marginTop: 24 }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <Paragraph>
            <strong>功能特性：</strong>
          </Paragraph>
          <ul>
            <li>基于 Ant Design Select 的所有功能</li>
            <li>使用 React Query 管理数据获取和缓存</li>
            <li>支持在下拉菜单中添加新分组</li>
            <li>支持手动刷新数据</li>
            <li>支持单选和多选模式</li>
            <li>完全可定制的样式</li>
          </ul>

          <Paragraph>
            <strong>数据源：</strong>
          </Paragraph>
          <ul>
            <li>
              使用 <code>services/account.ts</code> 中的 <code>getAccountGroupList</code> 方法
            </li>
            <li>数据缓存时间为 5 分钟</li>
            <li>
              添加分组功能依赖 <code>AccountGroupDrawer</code> 组件
            </li>
          </ul>
        </Space>
      </Card>
    </div>
  );
};

export default AccountGroupSelectExample;
