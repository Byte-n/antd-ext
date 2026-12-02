import type { RadioProps as AntdRadioProps, RadioChangeEvent } from 'antd';
import { Radio as AntdRadio } from 'antd';
import type { RadioGroupProps as AntdRadioGroupProps } from 'antd/es/radio';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface RadioProps<T>
  extends SheetDataCellProps<T>,
    Omit<AntdRadioProps, 'checked' | 'defaultChecked' | keyof SheetDataCellProps> {}

export interface RadioGroupProps<T>
  extends SheetDataCellProps<T>,
    Omit<AntdRadioGroupProps, keyof SheetDataCellProps> {}

function CellRadioGroup<T>({ value, onChange, ...restProps }: RadioGroupProps<T>) {
  return <AntdRadio.Group {...restProps} value={value} onChange={(e) => onChange?.(e.target.value)} />;
}

/**
 * Sheet表格中的单选框单元格组件
 *
 * 单组件按 boolean 值处理：checked 由 value 驱动，选中时回写 true
 *
 * @example
 * // 普通单选框模式
 * <CellRadio />
 */
function Radio({ value, onChange, ...restProps }: RadioProps<boolean>) {
  return (
    <AntdRadio
      {...restProps}
      checked={Boolean(value)}
      onChange={(e: RadioChangeEvent) => onChange?.(e.target.checked)}
    />
  );
}

(Radio as RadioType).Group = CellRadioGroup;

type RadioType = typeof Radio & {
  Group: typeof CellRadioGroup;
};

export default Radio as RadioType;
