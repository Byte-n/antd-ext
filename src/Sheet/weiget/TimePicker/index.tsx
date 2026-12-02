import type { TimePickerProps as AntdTimePickerProps } from 'antd';
import { TimePicker as AntdTimePicker } from 'antd';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface TimePickerProps
  extends SheetDataCellProps<AntdTimePickerProps['value']>,
    Omit<AntdTimePickerProps, 'value' | 'onChange' | 'defaultValue'> {}

export default function TimePicker({ value, onChange, style, variant = 'borderless', ...rest }: TimePickerProps) {
  return (
    <AntdTimePicker
      {...rest}
      variant={variant}
      value={value}
      onChange={(date) => onChange?.(date ?? undefined)}
      style={{ width: '100%', ...style }}
    />
  );
}
