import type { InputNumberProps as AntdInputNumberProps } from 'antd';
import { InputNumber as AntdInputNumber } from 'antd';
import React, { useCallback } from 'react';
import type { SheetDataCellProps } from '../../types';

type VT = number | string | null;
export interface InputNumberProps<T extends VT = VT>
  extends SheetDataCellProps<T>,
    Omit<AntdInputNumberProps<any>, keyof SheetDataCellProps<T>> {}

export default function <T extends VT = VT>({ value, onChange, style, ...rest }: InputNumberProps<T>) {
  const handleChange = useCallback(
    (v: number | string | null) => {
      // 清空时 antd 回调 null，统一归一化为 undefined
      onChange?.(v === null ? undefined : (v as T));
    },
    [onChange],
  );

  return (
    <AntdInputNumber<any>
      {...rest}
      variant="borderless"
      value={value}
      onChange={handleChange}
      style={{ width: '100%', ...style }}
    />
  );
}
