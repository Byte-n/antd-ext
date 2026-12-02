import type { TreeSelectProps as AntdTreeSelectProps } from 'antd';
import { TreeSelect as AntdTreeSelect } from 'antd';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface TreeSelectProps<Value = any>
  extends SheetDataCellProps<Value>,
    Omit<AntdTreeSelectProps<Value>, 'value' | 'onChange' | 'defaultValue'> {}

export default function TreeSelect<Value = any>({
  value,
  onChange,
  style,
  variant = 'borderless',
  ...rest
}: TreeSelectProps<Value>) {
  return (
    <AntdTreeSelect<Value>
      {...rest}
      variant={variant}
      value={value}
      onChange={(nextValue) => onChange?.(nextValue)}
      style={{ width: '100%', ...style }}
    />
  );
}
