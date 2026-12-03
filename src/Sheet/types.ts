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
 * Sheet.* 控件的受控取值契约。
 */
export interface SheetDataCellProps<Value = any> {
  value?: Value;
  onChange?: (value: Value | undefined) => void;
}

/**
 * 单元格可编辑性：布尔值表示整列，函数按行返回。
 */
export type SheetCellEditable<RecordType extends AnyObject = AnyObject> =
  | boolean
  | ((record: RecordType, rowIndex: number) => boolean);

/**
 * 单元格上下文：行数据、行索引与选中/校验/可编辑状态。
 */
export interface SheetCellContextValue<RecordType extends AnyObject = AnyObject> {
  record: RecordType;
  rowIndex: number;
  active: boolean;
  /** 当前单元格是否允许编辑；不可编辑时不进入激活态 */
  editable: boolean;
  /** 仅 Sheet 的校验错误，保存状态由调用方自行持有 */
  error?: string;
}

/** 数据列 render 参数：受控值与单元格上下文。 */
export interface SheetDataCellRenderArgs<RecordType extends AnyObject, Value>
  extends SheetCellContextValue<RecordType> {
  value: Value | undefined;
  onChange: (value: Value | undefined) => void;
}

/** 展示/动作列 render 参数。 */
export interface SheetRenderCellArgs<RecordType extends AnyObject> {
  record: RecordType;
  rowIndex: number;
}

export interface SheetOperatorActions<RecordType extends AnyObject> {
  insertRow: (prevIndex: number | null, value?: Partial<RecordType>) => void;
  deleteRow: (index: number) => void;
  updateCell: (index: number, data: Partial<RecordType>) => void;
}

/** 操作列 render 参数。 */
export interface SheetOperatorCellRenderArgs<RecordType extends AnyObject> extends SheetRenderCellArgs<RecordType> {
  actions: SheetOperatorActions<RecordType>;
}

export interface ColumnBase {
  title?: React.ReactNode;
  width?: number | string;
  minWidth?: number;
  fixed?: 'left' | 'right' | boolean;
  align?: Align | [Align, Align];
}

export interface DataColumnType<RecordType extends AnyObject, K extends keyof RecordType> extends ColumnBase {
  type?: 'data';
  key?: string;
  dataIndex: K;
  /** 是否允许编辑；默认 false，仅在有 render 时生效。函数按行求值，不可编辑的行不进入激活态，也不显示悬停提示。 */
  editable?: SheetCellEditable<RecordType>;
  render?: (args: SheetDataCellRenderArgs<RecordType, RecordType[K]>) => React.ReactNode;
  generateRowValue?: (opts: GenerateRowValueOptions<RecordType>, value: RecordType[]) => RecordType[K] | undefined;
  rule?: Rule;
}

export interface RenderColumnType<RecordType extends AnyObject> extends ColumnBase {
  type: 'render';
  key: string;
  render: (args: SheetRenderCellArgs<RecordType>) => React.ReactNode;
}

export interface OperatorColumnType<RecordType extends AnyObject> extends ColumnBase {
  type: 'operator';
  key: string;
  render?: (args: SheetOperatorCellRenderArgs<RecordType>) => React.ReactNode;
}

export type ColumnType<RecordType extends AnyObject> =
  | { [K in keyof RecordType]: DataColumnType<RecordType, K> }[keyof RecordType]
  | RenderColumnType<RecordType>
  | OperatorColumnType<RecordType>;

/**
 * 透传给底层 antd Table 的属性。
 *
 * `onRow` 会与单元格的选中/编辑交互冲突，因此不开放；行内点击请通过数据列或
 * `type: 'render'` 列自行渲染内容并绑定事件。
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
  | 'onRow'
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
