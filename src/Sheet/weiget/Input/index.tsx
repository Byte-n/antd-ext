import { DataCellComponentProps } from '@byte.n/antd-ext/Sheet/components/DataCell';
import React from 'react';
import EnhancedInput, { type EnhancedInputProps } from '../../../EnhancedInput';

export interface InputProps
  extends DataCellComponentProps<string>,
    Omit<EnhancedInputProps, keyof DataCellComponentProps<string>> {}

export default function Input(props: InputProps) {
  return <EnhancedInput {...props} />;
}
