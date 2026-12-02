import { Tooltip, TooltipProps } from 'antd';
import type { AnyObject } from 'antd/es/_util/type';
import classNames from 'classnames';
import React, { memo, useCallback, useMemo } from 'react';
import { isNil } from '../../utils/object';

type Align = 'center' | 'start' | 'end';

export interface DataCellProps<RecordType extends AnyObject = AnyObject> {
  componentProps?: any;
  Component: React.ComponentType<DataCellComponentProps>;
  value: RecordType;
  /** 当前行完整数据 */
  record: RecordType;
  rowIndex: number;
  dataIndex: keyof RecordType;
  onUpdateCellByKey: (index: number, dataIndex: keyof RecordType, v: any) => void;
  validateTooltip?: boolean | Omit<TooltipProps, 'open' | 'title'>;
  edited: boolean;
  errorMessage?: string | null;
  prefixCls: string;
  align?: Align | [Align, Align];
  className?: string;
}

export interface DataCellComponentProps<T = any> {
  value?: T;
  /**
   * 单元格值变化回调
   *
   * 清空单元格时以 undefined 回调
   */
  onChange?(value: T | undefined): void;
  className?: string;
}

export interface SheetRowContextValue<RecordType extends AnyObject = AnyObject> {
  /** 当前行完整数据 */
  record?: RecordType;
  /** 当前行索引 */
  rowIndex?: number;
}

const SheetRowContext = React.createContext<SheetRowContextValue>({});

/**
 * 读取当前单元格所在行的完整数据与索引。
 *
 * 仅在 Sheet 的单元格组件内调用。
 */
export function useSheetRow<RecordType extends AnyObject = AnyObject>(): SheetRowContextValue<RecordType> {
  return React.useContext(SheetRowContext) as SheetRowContextValue<RecordType>;
}

function DataCell<RecordType extends AnyObject = AnyObject>(props: DataCellProps<RecordType>) {
  const {
    Component,
    componentProps,
    value,
    record,
    rowIndex,
    dataIndex,
    validateTooltip,
    edited,
    errorMessage,
    prefixCls,
    onUpdateCellByKey,
    align,
    className,
  } = props;
  const onChange = useCallback(
    (v: any) => {
      onUpdateCellByKey(rowIndex, dataIndex, v);
    },
    [dataIndex, onUpdateCellByKey, rowIndex],
  );
  const aligns = useMemo<[Align, Align]>(() => {
    if (isNil(align)) {
      return ['start', 'center'];
    }
    if (Array.isArray(align)) {
      return [align[0], align[1] ?? align[0]];
    }
    return [align, align];
  }, [align]);
  const rowContext = useMemo<SheetRowContextValue<RecordType>>(() => ({ record, rowIndex }), [record, rowIndex]);
  const content = (
    <SheetRowContext.Provider value={rowContext}>
      <div
        className={classNames(
          `${prefixCls}-cell-inner`,
          `${prefixCls}-cell-align-x-${aligns[0]}`,
          `${prefixCls}-cell-align-y-${aligns[1]}`,
        )}
      >
        <Component {...componentProps} value={value} onChange={onChange} className={className} />
      </div>
    </SheetRowContext.Provider>
  );
  if (!validateTooltip || !Component) {
    return content;
  }
  return (
    <Tooltip
      rootClassName={`${prefixCls}-tip ${prefixCls}-tip-error`}
      {...(typeof validateTooltip === 'object' ? validateTooltip : {})}
      open={edited && Boolean(errorMessage)}
      title={errorMessage}
    >
      {content}
    </Tooltip>
  );
}

export default memo(DataCell) as typeof DataCell;
