import { DataCellComponentProps } from '@byte.n/antd-ext/Sheet/components/DataCell';
import { Radio as AntdRadio, RadioChangeEvent, RadioProps as AntdRadioProps } from 'antd';
import { RadioGroupProps as AntdRadioGroupProps } from 'antd/es/radio';
import React, { useCallback } from 'react';

export interface RadioProps<T>
  extends DataCellComponentProps<T>,
    Omit<AntdRadioProps, 'checked' | 'defaultChecked' | keyof DataCellComponentProps> {}

export interface RadioGroupProps<T>
  extends DataCellComponentProps<T>,
    Omit<AntdRadioGroupProps, keyof DataCellComponentProps> {}

function CellRadioGroup<T>(props: RadioGroupProps<T>) {
  const { value, onChange, ...restProps } = props;

  const onGroupChange = useCallback((e: any) => onChange?.(e.target.value), [onChange]);

  return <AntdRadio.Group {...restProps} value={value} onChange={onGroupChange} />;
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
function Radio(props: RadioProps<boolean>) {
  const { value, onChange, ...restProps } = props;

  const onChecked = useCallback(
    (e: RadioChangeEvent) => {
      onChange?.(e.target.checked);
    },
    [onChange],
  );

  return <AntdRadio {...restProps} checked={Boolean(value)} onChange={onChecked} />;
}

(Radio as RadioType).Group = CellRadioGroup;

type RadioType = typeof Radio & {
  Group: typeof CellRadioGroup;
};

export default Radio as RadioType;
