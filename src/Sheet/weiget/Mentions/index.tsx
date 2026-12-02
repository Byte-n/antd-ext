import type { MentionsProps as AntdMentionsProps } from 'antd';
import { Mentions as AntdMentions } from 'antd';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface MentionsProps
  extends SheetDataCellProps<string>,
    Omit<AntdMentionsProps, 'value' | 'onChange' | 'defaultValue'> {}

export default function Mentions({ value, onChange, style, variant = 'borderless', ...rest }: MentionsProps) {
  return (
    <AntdMentions
      {...rest}
      variant={variant}
      value={value}
      onChange={(nextValue) => onChange?.(nextValue)}
      style={{ width: '100%', ...style }}
    />
  );
}
