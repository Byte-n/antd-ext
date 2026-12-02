import type { DatePickerProps as AntdDatePickerProps } from 'antd';
import { DatePicker as AntdDatePicker } from 'antd';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface DatePickerProps<Value = any>
  extends SheetDataCellProps<Value>,
    Omit<AntdDatePickerProps<Value>, 'multiple' | 'defaultValue' | keyof SheetDataCellProps<Value>> {}

export default function DatePicker<Value = any>({
  value,
  onChange,
  style,
  variant = 'borderless',
  ...rest
}: DatePickerProps<Value>) {
  return (
    <AntdDatePicker<Value>
      {...rest}
      multiple={false}
      variant={variant}
      value={value}
      onChange={(date) => onChange?.(date ?? undefined)}
      style={{ width: '100%', ...style }}
    />
  );
}
