import { isNil } from '@byte.n/antd-ext/utils/object';
import React from 'react';
import type { SheetDataCellProps } from '../../types';

export interface TextProps<T> extends SheetDataCellProps<T> {
  className?: string;
  style?: React.CSSProperties;
}

export default function <T>({ value, className, style }: TextProps<T>) {
  return (
    <div className={className} style={{ color: 'var(--ant-color-text-disabled)', width: '100%', ...style }}>
      {isNil(value) ? '' : String(value)}
    </div>
  );
}
