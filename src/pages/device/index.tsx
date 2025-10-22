import { useEffect, useState, type FC } from 'react';
import { useDebounce } from 'ahooks';
import { Card, Col, Form, Input, List, Pagination, Row, Select, Spin } from 'antd';
import { useSearchParams } from 'react-router';
import DeviceCard from '@/components/ListItem/DeviceCard';
import PageContainer from '@/components/PageContainer';
import { useDeviceList, type DeviceListParams } from '@/hooks/useDeviceList';
import { OnlineStatusEnum, statusOptions } from '@/enums';
import type { Device } from '@/types/device';
// import useStyles from './style.style';
import styles from './index.module.css';

const FormItem = Form.Item;

const DeviceIndex: FC = () => {
  // const { styles } = useStyles();
  const [form] = Form.useForm();
  const [searchParams, setSearchParams] = useSearchParams();
  const id = searchParams.get('id');

  // 分页和筛选参数
  const [params, setParams] = useState<DeviceListParams>({
    pageNo: 1,
    pageSize: 20,
    deviceId: id,
  });

  // 处理URL参数中的id，自动填充到设备ID筛选条件
  useEffect(() => {
    const deviceId = searchParams.get('id');
    if (deviceId) {
      // 设置表单字段值
      form.setFieldsValue({ deviceId });

      // 从URL中移除id参数
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.delete('id');
      setSearchParams(newSearchParams, { replace: true });
    }
  }, [searchParams, form, setSearchParams]);

  // 使用防抖优化搜索参数
  const debouncedParams = useDebounce(params, { wait: 500 });

  // 获取设备列表数据
  const { data, isLoading, error } = useDeviceList(debouncedParams);

  const deviceList = data?.list || [];

  // 处理分页变化（分页不需要防抖，立即执行）
  const handlePageChange = (page: number, size: number) => {
    setParams((prev) => ({
      ...prev,
      pageNo: page,
      pageSize: size,
    }));
  };

  // 处理表单值变化
  const handleFormChange = (_: Record<string, unknown>, allValues: Record<string, unknown>) => {
    setParams((prev) => ({
      ...prev,
      pageNo: 1, // 重置到第一页
      ...allValues,
      isOnline: allValues.isOnline ? allValues.isOnline === OnlineStatusEnum.ONLINE : undefined, // 设备状态
    }));
  };

  // 渲染设备卡片
  const cardList = (
    <List<Device>
      rowKey="deviceId"
      loading={isLoading}
      grid={{
        gutter: 16,
        xs: 1,
        sm: 2,
        md: 2,
        lg: 3,
        xl: 3,
        xxl: 4,
      }}
      dataSource={deviceList}
      renderItem={(device) => (
        <List.Item>
          <DeviceCard data={device} className={styles.card} />
        </List.Item>
      )}
    />
  );

  // 错误处理
  if (error) {
    return (
      <div className={styles.coverCardList}>
        <Card>
          <div style={{ textAlign: 'center', padding: '50px 0' }}>
            <p>加载设备列表失败，请稍后重试</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <PageContainer
      className={styles.coverCardList}
      breadcrumb={{
        items: [
          { title: '首页', href: '/' },
          { title: '设备列表', href: '/devices' },
        ],
      }}
      extraContent={
        <Card variant="borderless" className={styles.searchCard}>
          <Form form={form} onValuesChange={handleFormChange}>
            <Row gutter={40}>
              <Col span={6}>
                <FormItem name="deviceName" label="设备名称">
                  <Input placeholder="请输入设备名称" />
                </FormItem>
              </Col>
              <Col span={6}>
                <FormItem name="deviceId" label="设备Id">
                  <Input placeholder="请输入设备Id" />
                </FormItem>
              </Col>
              <Col lg={6} md={10} sm={10} xs={24}>
                <FormItem label="设备状态" name="isOnline">
                  <Select
                    placeholder="不限"
                    allowClear
                    style={{
                      // maxWidth: 200,
                      width: '100%',
                    }}
                    options={statusOptions}
                  />
                </FormItem>
              </Col>
            </Row>
          </Form>
        </Card>
      }
    >
      <Spin spinning={isLoading}>
        <div className={styles.cardList}>{cardList}</div>
      </Spin>

      {/* 分页组件 */}
      <div style={{ textAlign: 'center', marginTop: 24 }}>
        <Pagination
          current={debouncedParams.pageNo}
          pageSize={debouncedParams.pageSize}
          total={data?.page_Info?.total_Count || 0}
          showSizeChanger
          showQuickJumper
          showTotal={(total, range) => `第 ${range[0]}-${range[1]} 条/总共 ${total} 条`}
          pageSizeOptions={['10', '20', '50', '100']}
          onChange={handlePageChange}
          onShowSizeChange={handlePageChange}
        />
      </div>
    </PageContainer>
  );
};

export default DeviceIndex;
