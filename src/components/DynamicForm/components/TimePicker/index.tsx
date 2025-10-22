// @ts-nocheck

import React, { memo, useCallback, useMemo } from 'react';
import type { TimePickerProps } from 'antd';
import { TimePicker } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';

export const JTimerPicker: React.FC<TimePickerProps> = memo(({ value, onChange, ...props }) => {
  const innerValue = useMemo(() => {
    if (!value) return value;
    return dayjs(value, props.format);
  }, [value, props.format]);

  const handleChange = useCallback(
    (time: Dayjs | null) => {
      const v = time ? time.format(props.format as string) : undefined;
      onChange?.(v as unknown);
    },
    [onChange, props.format],
  );

  return (
    <TimePicker style={{ width: '100%' }} {...props} value={innerValue} onChange={handleChange} />
  );
});

JTimerPicker.displayName = 'JTimerPicker';

export default JTimerPicker;
