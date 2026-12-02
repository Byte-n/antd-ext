import React from 'react';
import EnhancedInput, { type EnhancedInputProps } from '../../../EnhancedInput';
import type { SheetDataCellProps } from '../../types';

export interface InputProps
  extends SheetDataCellProps<string>,
    Omit<EnhancedInputProps, keyof SheetDataCellProps<string>> {}

export default function Input(props: InputProps) {
  return <EnhancedInput variant="borderless" {...props} style={{ width: '100%', ...props.style }} />;
}
