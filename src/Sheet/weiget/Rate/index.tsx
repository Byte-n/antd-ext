import type { RateProps as AntdRateProps } from 'antd';
import { Rate as AntdRate } from 'antd';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface RateProps
  extends SheetDataCellProps<number>,
    Omit<AntdRateProps, 'value' | 'onChange' | 'defaultValue'> {}

export default function Rate({ value, onChange, style, ...rest }: RateProps) {
  return (
    <AntdRate {...rest} value={value} onChange={(nextValue) => onChange?.(nextValue)} style={{ margin: 0, ...style }} />
  );
}
