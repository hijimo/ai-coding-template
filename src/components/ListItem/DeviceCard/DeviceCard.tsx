import React, { useState } from 'react';
import { AppleOutlined, LinuxOutlined, WindowsOutlined } from '@ant-design/icons';
import { Avatar, Badge, Card, message, Typography } from 'antd';
import dayjs from 'dayjs';
import { postSetDeviceAlias } from '@/services/device';
import type { DeviceCardProps } from './interface';
import styles from './styles.module.css';

const getIconColor = (os?: string) => {
  if (os?.toLowerCase?.()?.includes?.('windows')) {
    return '#1890ff';
  }
  if (os?.toLowerCase?.()?.includes?.('mac')) {
    return '#52c41a';
  }
  return '#f56a00';
};
/**
 * 设备卡片组件
 */
const DeviceCard: React.FC<DeviceCardProps> = ({ data, ...cardProps }) => {
  const { isOnline, os, deviceId, deviceName, displayName, lastUName, lastOnlineTime } = data;

  const [currentDisplayName, setCurrentDisplayName] = useState(displayName || deviceName);

  const getIcon = () => {
    if (os?.toLowerCase?.()?.includes?.('windows')) {
      return <WindowsOutlined style={{ fontSize: 22 }} />;
    }
    if (os?.toLowerCase?.()?.includes?.('mac')) {
      return <AppleOutlined style={{ fontSize: 22 }} />;
    }
    return <LinuxOutlined style={{ fontSize: 22 }} />;
  };

  /**
   * 处理设备名称修改
   */
  const handleNameChange = async (value: string) => {
    if (!value.trim()) {
      message.error('设备名称不能为空');
      return;
    }

    if (value === currentDisplayName) {
      return;
    }

    try {
      await postSetDeviceAlias({
        device_id: deviceId,
        display_name: value.trim(),
      });
      setCurrentDisplayName(value.trim());
      message.success('设备名称修改成功');
    } catch (error) {
      message.error('设备名称修改失败');
      console.error('修改设备名称失败:', error);
    }
  };

  return (
    <Card
      {...cardProps}
      variant="borderless"
      className={`${styles.deviceCard} ${cardProps.className || ''}`}
    >
      <Card.Meta
        avatar={<Avatar style={{ backgroundColor: getIconColor(os) }} src={getIcon()} size={32} />}
        className={styles.meta || ''}
        title={
          <div className="flex mb-6 items-center gap-2">
            <div className="flex-1 min-w-0">
              <Typography.Text
                editable={{
                  onChange: handleNameChange,
                  tooltip: '点击编辑设备名称',
                  triggerType: ['icon', 'text'],
                }}
                style={{ fontSize: 14, maxWidth: '90%' }}
                ellipsis={{ tooltip: currentDisplayName }}
              >
                {currentDisplayName}
              </Typography.Text>
            </div>

            <Badge
              className="flex-shrink-0"
              status={isOnline ? 'success' : 'default'}
              text={isOnline ? '在线' : '离线'}
            />
          </div>
        }
      />

      <div className={styles.deviceInfo}>
        <div className={styles.infoItem}>
          <span className={styles.label}>Id:</span>
          <span className={styles.value}>{deviceId}</span>
        </div>
        {/* <div className={styles.infoItem}>
          <span className={styles.label}>上次登录ip:</span>
          <span className={styles.value}>{public_ip}</span>
        </div>
        <div className={styles.infoItem}>
          <span className={styles.label}>客户端版本:</span>
          <span className={styles.value}>{last_version}</span>
        </div> */}
      </div>

      <div className="mt-4  text-sm flex gap-4">
        <div className="flex-1">最后使用: {lastUName}</div>
        <div className="text-gray-500"> {dayjs(lastOnlineTime).fromNow()}</div>
      </div>
    </Card>
  );
};

export default DeviceCard;
