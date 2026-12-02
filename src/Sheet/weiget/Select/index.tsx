import type { SelectProps as AntdSelectProps } from 'antd';
import { Select as AntdSelect } from 'antd';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface SelectProps<Value = any>
  extends SheetDataCellProps<Value>,
    Omit<AntdSelectProps<Value>, keyof SheetDataCellProps<Value>> {}

export default function Select<Value = any>({
  value,
  onChange,
  style,
  variant = 'borderless',
  ...rest
}: SelectProps<Value>) {
  return (
    <AntdSelect<Value>
      {...rest}
      variant={variant}
      value={value}
      onChange={(nextValue) => onChange?.(nextValue)}
      style={{ width: '100%', ...style }}
    />
  );
}
