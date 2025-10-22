import React, { useMemo } from 'react';
import { Card, Checkbox } from 'antd';
import classNames from 'classnames';
import dayjs from 'dayjs';
import { DATE_FORMAT_DATE } from '@/variables';
import type { RPACardProps } from './interface';
import styles from './styles.module.css';

/**
 * RPA卡片组件
 */
const RPACard: React.FC<RPACardProps> = ({
  data,
  checkable = false,
  checked = false,
  disabled = false,
  onCheckedChange,
  ...cardProps
}) => {
  // 检查是否过期
  const isExpired = dayjs().isAfter(dayjs(data.expire_time));
  // 如果过期则禁用
  const isDisabled = disabled || isExpired;

  const handleCheckChange = (e: { target: { checked: boolean } }) => {
    if (isDisabled) return;
    onCheckedChange?.(e.target.checked, data);
  };

  const handleCardClick = () => {
    if (isDisabled || !checkable) return;
    onCheckedChange?.(!checked, data);
  };

  const avatarUrl = useMemo(() => {
    if (!data?.logo_url) {
      return import.meta.env.VITE_DEFAULT_IMAGE;
    }
    if (!data.logo_url.includes('//')) {
      return `https://${data.logo_url}`;
    }
    return data.logo_url;
  }, [data]);

  return (
    <Card
      {...cardProps}
      variant="borderless"
      className={classNames(styles.rpaCard, cardProps.className, {
        [styles.checked]: checked,
        [styles.disabled]: isDisabled,
      })}
      onClick={handleCardClick}
    >
      {checkable && (
        <div className={styles.checkboxWrapper}>
          <Checkbox
            checked={checked}
            disabled={isDisabled}
            onChange={handleCheckChange}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <Card.Meta
        avatar={<img src={avatarUrl} alt={data.name_cn} className={styles.avatar} />}
        title={data.name_cn}
        className={styles.meta || ''}
      />
      <div className={classNames(styles.content, 'text-gray-500 line-clamp-2')}>
        {data.desc?.slice(0, 200)}
      </div>

      <div
        className={classNames(styles.footer, {
          'text-red-500': isExpired,
          'text-gray-500': !isExpired,
        })}
      >
        有效期至 {dayjs(data.expire_time).format(DATE_FORMAT_DATE)}
        {isExpired && ' (已过期)'}
      </div>
    </Card>
  );
};

export default RPACard;
