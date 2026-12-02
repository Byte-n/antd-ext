import type { SliderSingleProps as AntdSliderProps } from 'antd';
import { Slider as AntdSlider } from 'antd';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

type TV = number;

export interface SliderProps<T extends TV = TV>
  extends SheetDataCellProps<T>,
    Omit<AntdSliderProps, keyof SheetDataCellProps> {}

export default function <T extends TV = TV>({ value, onChange, style, ...rest }: SliderProps<T>) {
  return <AntdSlider {...rest} value={value} onChange={(v) => onChange?.(v as T)} style={{ margin: 0, ...style }} />;
}
