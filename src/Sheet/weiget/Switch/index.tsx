import type { SwitchProps as AntdSwitchProps } from 'antd';
import { Switch as AntdSwitch } from 'antd';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface SwitchProps
  extends SheetDataCellProps<boolean>,
    Omit<AntdSwitchProps, 'checked' | 'defaultChecked' | keyof SheetDataCellProps> {}

export default function Switch({ value, onChange, ...rest }: SwitchProps) {
  return <AntdSwitch {...rest} checked={Boolean(value)} onChange={(checked) => onChange?.(checked)} />;
}
