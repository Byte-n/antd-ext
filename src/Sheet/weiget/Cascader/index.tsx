import { Cascader as AntdCascader } from 'antd';
import type { CascaderProps as AntdCascaderProps } from 'antd/es/cascader';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface CascaderProps<Value = any>
  extends SheetDataCellProps<Value[]>,
    Omit<AntdCascaderProps<any, any, any>, 'value' | 'onChange' | 'defaultValue'> {}

export default function Cascader<Value = any>({
  value,
  onChange,
  style,
  variant = 'borderless',
  ...rest
}: CascaderProps<Value>) {
  return (
    <AntdCascader<any, any>
      {...rest}
      variant={variant}
      value={value as any[]}
      onChange={(nextValue) => onChange?.(nextValue as Value[])}
      style={{ width: '100%', ...style }}
    />
  );
}
