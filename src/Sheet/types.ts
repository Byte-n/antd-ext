import type { Rule } from '@rc-component/async-validator/es';
import type { TableProps, TooltipProps } from 'antd';
import type { AnyObject } from 'antd/es/_util/type';
import type React from 'react';

type Align = 'center' | 'start' | 'end';

export interface GenerateRowValueOptions<RecordType extends AnyObject = AnyObject> {
  prevValue?: RecordType;
  prevIndex?: number;
  index: number;
  nextValue?: RecordType;
  nextIndex?: number;
}

/**
 * 数据单元格的受控取值契约。
 *
 * Sheet 负责单元格框架与行数据，组件只负责值输入。
 */
export interface SheetDataCellProps<Value = any> {
  value?: Value;
  onChange?: (value: Value | undefined) => void;
}

/**
 * 单元格上下文：行数据、行索引与单元格状态。
 */
export interface SheetCellContextValue<RecordType extends AnyObject = AnyObject> {
  record: RecordType;
  rowIndex: number;
  active: boolean;
  error?: string;
  pending?: boolean;
}

export interface ColumnBase {
  title?: React.ReactNode;
  width?: number | string;
  minWidth?: number;
  fixed?: 'left' | 'right' | boolean;
  align?: Align | [Align, Align];
}

export interface DataColumnType<
  RecordType extends AnyObject,
  K extends keyof RecordType,
  Props extends SheetDataCellProps<RecordType[K]> = any,
> extends ColumnBase {
  type?: 'data';
  key?: string;
  dataIndex: K;
  Component?: React.ComponentType<Props>;
  componentProps?: Omit<Props, keyof SheetDataCellProps<RecordType[K]>>;
  generateRowValue?: (opts: GenerateRowValueOptions<RecordType>, value: RecordType[]) => RecordType[K] | undefined;
  rule?: Rule;
}

export interface RenderColumnType<RecordType extends AnyObject> extends ColumnBase {
  type: 'render';
  key: string;
  render: (record: RecordType, rowIndex: number) => React.ReactNode;
}

export interface SheetOperatorActions<RecordType extends AnyObject> {
  insertRow: (prevIndex: number | null, value?: Partial<RecordType>) => void;
  deleteRow: (index: number) => void;
  updateCell: (index: number, data: Partial<RecordType>) => void;
}

export interface OperatorColumnType<RecordType extends AnyObject> extends ColumnBase {
  type: 'operator';
  key: string;
  render?: (record: RecordType, rowIndex: number, actions: SheetOperatorActions<RecordType>) => React.ReactNode;
}

export type ColumnType<RecordType extends AnyObject> =
  | { [K in keyof RecordType]: DataColumnType<RecordType, K> }[keyof RecordType]
  | RenderColumnType<RecordType>
  | OperatorColumnType<RecordType>;

/**
 * 透传给底层 antd Table 的属性。
 */
export type SheetTableProps<RecordType extends AnyObject> = Omit<
  TableProps<RecordType>,
  | 'columns'
  | 'dataSource'
  | 'rowKey'
  | 'size'
  | 'className'
  | 'style'
  | 'classNames'
  | 'styles'
  | 'prefixCls'
  | 'onChange'
  | 'ref'
>;

export interface SheetOwnProps<RecordType extends AnyObject> {
  prefixCls?: string;
  columns: ColumnType<RecordType>[];
  /** 受控行数据；Sheet 不维护内部数据状态 */
  value?: RecordType[];
  onChange?: (value: RecordType[]) => void;
  /**
   * 行数据变化时触发，可用于按行调用保存接口。
   *
   * 输入类组件每次输入都会触发，需要按行保存时请在回调内自行防抖。
   */
  onRowChange?: (record: RecordType, prevRecord: RecordType, index: number) => void;
  onRowDelete?: (record: RecordType, index: number) => void;
  onRowInsert?: (record: RecordType, index: number) => void;
  size?: TableProps['size'];
  className?: string;
  style?: React.CSSProperties;
  classNames?: TableProps['classNames'];
  styles?: TableProps['styles'];
  renderEmpty?: (props: { insertRow: () => void }) => React.ReactNode;
  cellState?: (record: RecordType, columnKey: string) => { pending?: boolean; error?: string } | undefined;
  validateTooltip?: boolean | Omit<TooltipProps, 'open' | 'title'>;
}

export type SheetProps<RecordType extends AnyObject> = SheetOwnProps<RecordType> &
  SheetTableProps<RecordType> &
  {
    [K in keyof RecordType]: {
      rowKey: K;
      createNewKey: (opt: GenerateRowValueOptions<RecordType>, value: RecordType[]) => RecordType[K];
    };
  }[keyof RecordType];
