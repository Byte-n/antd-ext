import type { AutoCompleteProps as AntdAutoCompleteProps } from 'antd';
import { AutoComplete as AntdAutoComplete } from 'antd';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface AutoCompleteProps<Value = any>
  extends SheetDataCellProps<Value>,
    Omit<AntdAutoCompleteProps<Value>, keyof SheetDataCellProps<Value>> {}

export default function AutoComplete<Value = any>({
  value,
  onChange,
  style,
  variant = 'borderless',
  ...rest
}: AutoCompleteProps<Value>) {
  return (
    <AntdAutoComplete<Value>
      {...rest}
      variant={variant}
      value={value}
      onChange={(nextValue) => onChange?.(nextValue)}
      style={{ width: '100%', ...style }}
    />
  );
}
