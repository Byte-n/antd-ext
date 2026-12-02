import { DataCellComponentProps } from '@byte.n/antd-ext/Sheet/components/DataCell';
import { InputNumber as AntdInputNumber, InputNumberProps as AntdInputNumberProps } from 'antd';
import React, { useCallback } from 'react';

type VT = number | string | null;
export interface InputNumberProps<T extends VT = VT>
  extends DataCellComponentProps<T>,
    Omit<AntdInputNumberProps<any>, keyof DataCellComponentProps<T>> {}

export default function <T extends VT = VT>(props: InputNumberProps<T>) {
  const { value, onChange, ...rest } = props;

  const handleChange = useCallback(
    (v: number | string | null) => {
      // 清空时 antd 回调 null，统一归一化为 undefined
      onChange?.(v === null ? undefined : (v as T));
    },
    [onChange],
  );

  return <AntdInputNumber<any> {...rest} value={value} onChange={handleChange} />;
}
