import type { ColorPickerProps as AntdColorPickerProps } from 'antd';
import { ColorPicker as AntdColorPicker } from 'antd';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface ColorPickerProps
  extends SheetDataCellProps<AntdColorPickerProps['value']>,
    Omit<AntdColorPickerProps, 'value' | 'onChange' | 'defaultValue'> {}

export default function ColorPicker({ value, onChange, style, ...rest }: ColorPickerProps) {
  return (
    <AntdColorPicker
      {...rest}
      value={value}
      onChange={(color) => onChange?.(color)}
      style={{ width: '100%', border: 'none', background: 'transparent', boxShadow: 'none', ...style }}
    />
  );
}
