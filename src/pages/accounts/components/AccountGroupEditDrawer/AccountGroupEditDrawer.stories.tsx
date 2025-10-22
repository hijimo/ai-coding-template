import { useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, message } from 'antd';
import AccountGroupDrawer from './AccountGroupEditDrawer';
import type { AccountGroupDrawerRef } from './interface';

const meta: Meta<typeof AccountGroupDrawer> = {
  title: 'Pages/Accounts/AccountGroupDrawer',
  component: AccountGroupDrawer,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof AccountGroupDrawer>;

// 使用示例组件
const AccountGroupDrawerExample = () => {
  const drawerRef = useRef<AccountGroupDrawerRef>(null);

  const handleOpenCreate = () => {
    drawerRef.current?.open();
  };

  const handleOpenEdit = () => {
    drawerRef.current?.open({
      id: 1,
      name: '测试分组',
    });
  };

  const handleSuccess = () => {
    message.success('操作成功');
  };

  return (
    <div style={{ display: 'flex', gap: '16px' }}>
      <Button type="primary" onClick={handleOpenCreate}>
        新建分组
      </Button>
      <Button onClick={handleOpenEdit}>编辑分组</Button>
      <AccountGroupDrawer ref={drawerRef} onSuccess={handleSuccess} />
    </div>
  );
};

export const Default: Story = {
  render: () => <AccountGroupDrawerExample />,
};

export const CreateMode: Story = {
  render: () => {
    const drawerRef = useRef<AccountGroupDrawerRef>(null);

    return (
      <>
        <Button type="primary" onClick={() => drawerRef.current?.open()}>
          打开新建分组
        </Button>
        <AccountGroupDrawer ref={drawerRef} />
      </>
    );
  },
};

export const EditMode: Story = {
  render: () => {
    const drawerRef = useRef<AccountGroupDrawerRef>(null);

    return (
      <>
        <Button onClick={() => drawerRef.current?.open({ id: 1, name: '测试分组' })}>
          打开编辑分组
        </Button>
        <AccountGroupDrawer ref={drawerRef} />
      </>
    );
  },
};
export const EditMode2: Story = {
  render: () => {
    const drawerRef = useRef<AccountGroupDrawerRef>(null);

    return (
      <>
        <Button onClick={() => drawerRef.current?.open({ id: 1, name: '测试分组' })}>
          打开编辑分组2
        </Button>
        <AccountGroupDrawer ref={drawerRef} />
      </>
    );
  },
};
