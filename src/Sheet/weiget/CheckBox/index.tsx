import type { CheckboxProps as AntdCheckboxProps } from 'antd';
import { Checkbox as AntdCheckbox } from 'antd';
import type { CheckboxGroupProps } from 'antd/es/checkbox';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface CheckBoxProps<T>
  extends SheetDataCellProps<T>,
    Omit<AntdCheckboxProps, 'checked' | 'defaultChecked' | keyof SheetDataCellProps> {}

export interface CellCheckBoxGroupProps<T>
  extends SheetDataCellProps<T[]>,
    Omit<CheckboxGroupProps, keyof SheetDataCellProps> {}

function CellCheckBoxGroup<T>({ value, onChange, ...restProps }: CellCheckBoxGroupProps<T>) {
  return (
    <AntdCheckbox.Group<T> {...restProps} value={value ?? []} onChange={(checkedValues) => onChange?.(checkedValues)} />
  );
}

/**
 * Sheet表格中的复选框单元格组件
 *
 * @example
 * // 普通复选框模式
 * <CellCheckBox />
 */
function CellCheck({ value, onChange, ...restProps }: CheckBoxProps<boolean>) {
  return <AntdCheckbox {...restProps} checked={Boolean(value)} onChange={(e) => onChange?.(e.target.checked)} />;
}

(CellCheck as CellCheckBoxType).Group = CellCheckBoxGroup;

type CellCheckBoxType = typeof CellCheck & {
  Group: typeof CellCheckBoxGroup;
};
export default CellCheck as CellCheckBoxType;
