import type { AnyObject } from 'antd/es/_util/type';
import { createContext, useContext } from 'react';
import type { SheetCellContextValue } from '../types';

export const SheetCellContext = createContext<SheetCellContextValue<AnyObject> | null>(null);

/**
 * 读取当前单元格的行数据、行索引与状态。
 *
 * 仅在 Sheet 的单元格内调用。
 */
export function useSheetCell<RecordType extends AnyObject = AnyObject>(): SheetCellContextValue<RecordType> {
  const context = useContext(SheetCellContext);
  if (!context) {
    throw new Error('useSheetCell must be used within a Sheet cell.');
  }
  return context as SheetCellContextValue<RecordType>;
}
