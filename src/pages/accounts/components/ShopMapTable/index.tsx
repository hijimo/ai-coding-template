import { Table } from 'antd';

interface ShopMapTableProps {
  dataSource: any[];
  loading: boolean;
}

const ShopMapTable = ({ dataSource, loading }: ShopMapTableProps) => {
  const columns = [
    {
      title: '店铺ID',
      dataIndex: 'shop_id',
    },
    {
      title: '店铺名称',
      dataIndex: 'shop_name',
    },
    {
      title: '平台店铺名称',
      dataIndex: 'platform_shop_name',
    },
  ];

  return (
    <div
      style={{
        maxHeight: 600,
        minWidth: 400,
        maxWidth: 800,
        overflowY: 'auto',
      }}
    >
      <Table
        size="small"
        columns={columns}
        loading={loading}
        dataSource={dataSource}
        pagination={
          dataSource?.length > 20
            ? {
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/总共 ${total} 条`,
              }
            : false
        }
      />
    </div>
  );
};

export default ShopMapTable;
