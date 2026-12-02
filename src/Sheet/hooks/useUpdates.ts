import { useMemoizedFn } from 'ahooks';
import type { AnyObject } from 'antd/es/_util/type';
import type { ColumnType, DataColumnType, GenerateRowValueOptions } from '../types';

export type { GenerateRowValueOptions };

export interface UseUpdatesParams<
  RecordType extends AnyObject = AnyObject,
  RowKey extends keyof RecordType = keyof RecordType,
> {
  value: RecordType[];
  columns: ColumnType<RecordType>[];
  rowKey: RowKey;
  createNewKey: (opt: GenerateRowValueOptions<RecordType>, value: RecordType[]) => RecordType[RowKey];
  change: (newValue: RecordType[]) => void;
  /** 行内数据发生变化时触发，record 为变化后的行，prevRecord 为变化前的行 */
  onRowChange?: (record: RecordType, prevRecord: RecordType, index: number) => void;
  /** 新增行时触发 */
  onRowInsert?: (record: RecordType, index: number) => void;
  /** 删除行时触发 */
  onRowDelete?: (record: RecordType, index: number) => void;
}

export interface UseUpdatesReturn<RecordType extends AnyObject = AnyObject> {
  updateCellByKey: (idx: number, key: keyof RecordType, v: any) => void;
  updateCell: (idx: number, obj: Partial<RecordType>) => void;
  insertRow: (prevIndex: number | null, value?: Partial<RecordType>) => void;
  deleteRow: (index: number) => void;
}

export function useUpdates<
  RecordType extends AnyObject = AnyObject,
  RowKey extends keyof RecordType = keyof RecordType,
>(params: UseUpdatesParams<RecordType, RowKey>): UseUpdatesReturn<RecordType> {
  const { value, columns, rowKey, createNewKey, change, onRowChange, onRowInsert, onRowDelete } = params;

  const updateCellByKey = useMemoizedFn((idx: number, key: keyof RecordType, v: any) => {
    const prevRecord = value[idx];
    const nextRecord = { ...prevRecord, [key]: v };
    const newValue = [...value];
    newValue[idx] = nextRecord;
    change(newValue);
    onRowChange?.(nextRecord, prevRecord, idx);
  });

  const updateCell = useMemoizedFn((idx: number, obj: Partial<RecordType>) => {
    const prevRecord = value[idx];
    const nextRecord = { ...prevRecord, ...obj };
    const newValue = [...value];
    newValue[idx] = nextRecord;
    change(newValue);
    onRowChange?.(nextRecord, prevRecord, idx);
  });

  const insertRow = useMemoizedFn((prevIndex: number | null, v?: Partial<RecordType>) => {
    const curIdx = prevIndex === null ? 0 : prevIndex + 1;
    const opts: GenerateRowValueOptions<RecordType> = { index: curIdx };
    if (prevIndex !== null) {
      opts.prevIndex = prevIndex;
      opts.prevValue = value[prevIndex];
    }
    if (curIdx + 1 < value.length) {
      opts.nextIndex = curIdx + 1;
      opts.nextValue = value[curIdx + 1];
    }

    const emptyRow: Record<string, unknown> = {
      [rowKey]: createNewKey(opts, value),
    };

    columns.forEach((column) => {
      if ('dataIndex' in column && column.generateRowValue) {
        emptyRow[column.dataIndex as string] = (
          column as DataColumnType<RecordType, keyof RecordType>
        ).generateRowValue?.(opts, value);
      }
    });

    const newRow = { ...emptyRow, ...(v as RecordType) } as RecordType;
    const newValue = [...value];
    newValue.splice(curIdx, 0, newRow);
    change(newValue);
    onRowInsert?.(newRow, curIdx);
  });

  const deleteRow = useMemoizedFn((index: number) => {
    const removed = value[index];
    const newValue = [...value];
    newValue.splice(index, 1);
    change(newValue);
    if (removed !== undefined) {
      onRowDelete?.(removed, index);
    }
  });

  return {
    updateCellByKey,
    updateCell,
    insertRow,
    deleteRow,
  };
}
