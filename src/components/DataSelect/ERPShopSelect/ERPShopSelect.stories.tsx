import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { message } from 'antd';
import type { ERPShopData } from '@/types/account';
import { ERPShopSelect } from './ERPShopSelect';

const meta: Meta<typeof ERPShopSelect> = {
  title: 'DataSelect/ERPShopSelect',
  component: ERPShopSelect,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onDataChange: { action: 'data changed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 基础示例
export const Default: Story = {
  args: {
    placeholder: '请选择ERP店铺',
  },
  render: (args) => {
    const [selectedData, setSelectedData] = useState<ERPShopData[]>([]);
    const [selectValue, setSelectValue] = useState<number[]>([]);

    const handleDataChange = (data: ERPShopData[]) => {
      setSelectedData(data);
      message.success(`已选择 ${data.length} 个店铺`);
    };

    const handleChange = (value: any, option?: any) => {
      setSelectValue(value);
      console.log('Select value changed:', value);
      console.log('Select option changed:', option);
    };

    return (
      <div style={{ width: 400 }}>
        <ERPShopSelect
          {...args}
          value={selectValue}
          onDataChange={handleDataChange}
          onChange={handleChange}
        />
        {selectedData.length > 0 && (
          <div style={{ marginTop: 16, padding: 12, background: '#f5f5f5', borderRadius: 6 }}>
            <h4>已选择的店铺：</h4>
            {selectedData.map((shop) => (
              <div key={shop.shop_id} style={{ marginBottom: 4 }}>
                {shop.shop_name} ({shop.shop_site})
              </div>
            ))}
          </div>
        )}
      </div>
    );
  },
};

// 禁用状态
export const Disabled: Story = {
  args: {
    placeholder: '请选择ERP店铺',
    disabled: true,
  },
};

// 带初始值
export const WithInitialValue: Story = {
  args: {
    placeholder: '请选择ERP店铺',
  },
  render: (args) => {
    const [selectedData, setSelectedData] = useState<ERPShopData[]>([]);
    const [selectValue, setSelectValue] = useState<number[]>([1, 2, 3]); // 模拟初始值

    const handleDataChange = (data: ERPShopData[]) => {
      setSelectedData(data);
      message.success(`已选择 ${data.length} 个店铺`);
    };

    const handleChange = (value: any, option?: any) => {
      setSelectValue(value);
      console.log('Select value changed:', value);
    };

    return (
      <div style={{ width: 400 }}>
        <ERPShopSelect
          {...args}
          value={selectValue}
          onDataChange={handleDataChange}
          onChange={handleChange}
        />
        {selectedData.length > 0 && (
          <div style={{ marginTop: 16, padding: 12, background: '#f5f5f5', borderRadius: 6 }}>
            <h4>已选择的店铺：</h4>
            {selectedData.map((shop) => (
              <div key={shop.shop_id} style={{ marginBottom: 4 }}>
                {shop.shop_name} ({shop.shop_site})
              </div>
            ))}
          </div>
        )}
      </div>
    );
  },
};

// 单选模式
export const SingleSelect: Story = {
  args: {
    placeholder: '请选择ERP店铺（单选）',
    multiple: false,
  },
  render: (args) => {
    const [selectedData, setSelectedData] = useState<ERPShopData[]>([]);
    const [selectValue, setSelectValue] = useState<number[]>([]);

    const handleDataChange = (data: ERPShopData[]) => {
      setSelectedData(data);
      message.success(`已选择店铺: ${data[0]?.shop_name || '无'}`);
    };

    const handleChange = (value: any, option?: any) => {
      setSelectValue(value);
      console.log('Select value changed:', value);
    };

    return (
      <div style={{ width: 400 }}>
        <h3>单选模式测试</h3>
        <p>测试要点：</p>
        <ul>
          <li>Select 显示为单选样式（无多选标签）</li>
          <li>只能选择一个店铺</li>
          <li>需要点击"提交"按钮确认选择</li>
          <li>可以取消选择</li>
        </ul>
        <ERPShopSelect
          {...args}
          value={selectValue}
          onDataChange={handleDataChange}
          onChange={handleChange}
        />
        {selectedData.length > 0 && (
          <div style={{ marginTop: 16, padding: 12, background: '#e6f7ff', borderRadius: 6 }}>
            <h4>已选择的店铺：</h4>
            <div>
              {selectedData[0].shop_name} ({selectedData[0].shop_site})
            </div>
          </div>
        )}
      </div>
    );
  },
};

// 单选模式 - 带初始值
export const SingleSelectWithInitialValue: Story = {
  args: {
    placeholder: '请选择ERP店铺（单选）',
    multiple: false,
  },
  render: (args) => {
    const [selectedData, setSelectedData] = useState<ERPShopData[]>([]);
    const [selectValue, setSelectValue] = useState<number[]>([1]); // 单个初始值

    const handleDataChange = (data: ERPShopData[]) => {
      setSelectedData(data);
      message.success(`已选择店铺: ${data[0]?.shop_name || '无'}`);
    };

    const handleChange = (value: any, option?: any) => {
      setSelectValue(value);
      console.log('Select value changed:', value);
    };

    return (
      <div style={{ width: 400 }}>
        <h3>单选模式 - 带初始值</h3>
        <ERPShopSelect
          {...args}
          value={selectValue}
          onDataChange={handleDataChange}
          onChange={handleChange}
        />
        {selectedData.length > 0 && (
          <div style={{ marginTop: 16, padding: 12, background: '#e6f7ff', borderRadius: 6 }}>
            <h4>已选择的店铺：</h4>
            <div>
              {selectedData[0].shop_name} ({selectedData[0].shop_site})
            </div>
          </div>
        )}
      </div>
    );
  },
};

// 边界情况：单选模式传入多个值
export const SingleSelectWithMultipleValues: Story = {
  args: {
    placeholder: '请选择ERP店铺（单选）',
    multiple: false,
  },
  render: (args) => {
    const [selectedData, setSelectedData] = useState<ERPShopData[]>([]);
    const [selectValue, setSelectValue] = useState<number[]>([1, 2, 3]); // 传入多个值

    const handleDataChange = (data: ERPShopData[]) => {
      setSelectedData(data);
      message.info(`已选择 ${data.length} 个店铺`);
    };

    const handleChange = (value: any, option?: any) => {
      setSelectValue(value);
      console.log('Select value changed:', value);
    };

    return (
      <div style={{ width: 400 }}>
        <h3>边界情况测试：单选模式传入多个值</h3>
        <p style={{ color: '#ff4d4f' }}>初始值为 [1, 2, 3]，但单选模式下应该只显示第一个值</p>
        <ERPShopSelect
          {...args}
          value={selectValue}
          onDataChange={handleDataChange}
          onChange={handleChange}
        />
        {selectedData.length > 0 && (
          <div style={{ marginTop: 16, padding: 12, background: '#fff7e6', borderRadius: 6 }}>
            <h4>已选择的店铺：</h4>
            {selectedData.map((shop) => (
              <div key={shop.shop_id} style={{ marginBottom: 4 }}>
                {shop.shop_name} ({shop.shop_site})
              </div>
            ))}
          </div>
        )}
      </div>
    );
  },
};

// 模式切换测试
export const ModeSwitching: Story = {
  args: {
    placeholder: '请选择ERP店铺',
  },
  render: (args) => {
    const [selectedData, setSelectedData] = useState<ERPShopData[]>([]);
    const [selectValue, setSelectValue] = useState<number[]>([1, 2, 3]);
    const [isMultiple, setIsMultiple] = useState(true);

    const handleDataChange = (data: ERPShopData[]) => {
      setSelectedData(data);
      message.success(`已选择 ${data.length} 个店铺`);
    };

    const handleChange = (value: any, option?: any) => {
      setSelectValue(value);
      console.log('Select value changed:', value);
    };

    return (
      <div style={{ width: 400 }}>
        <h3>模式切换测试</h3>
        <div style={{ marginBottom: 16 }}>
          <button
            onClick={() => setIsMultiple(!isMultiple)}
            style={{
              padding: '8px 16px',
              background: '#1890ff',
              color: 'white',
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer',
            }}
          >
            切换到{isMultiple ? '单选' : '多选'}模式
          </button>
          <span style={{ marginLeft: 16 }}>当前模式: {isMultiple ? '多选' : '单选'}</span>
        </div>
        <ERPShopSelect
          {...args}
          multiple={isMultiple}
          value={selectValue}
          onDataChange={handleDataChange}
          onChange={handleChange}
        />
        {selectedData.length > 0 && (
          <div style={{ marginTop: 16, padding: 12, background: '#f5f5f5', borderRadius: 6 }}>
            <h4>已选择的店铺：</h4>
            {selectedData.map((shop) => (
              <div key={shop.shop_id} style={{ marginBottom: 4 }}>
                {shop.shop_name} ({shop.shop_site})
              </div>
            ))}
          </div>
        )}
      </div>
    );
  },
};
