import { useClickAway, useMemoizedFn, useMount } from 'ahooks';
import { GetProp, GetRef, Table, TableProps, Tooltip, type TooltipProps } from 'antd';
import { getStatusClassNames } from 'antd/es/_util/statusUtils';
import type { AnyObject } from 'antd/es/_util/type';
import ConfigProvider, { ConfigContext } from 'antd/es/config-provider';
import { FormItemInputContext } from 'antd/es/form/context';
import classNames from 'classnames';
import React, { useCallback, useContext, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { isNil } from '../utils/object';
import Empty from './components/Empty';
import OperatorColumn from './components/OperatorColumn';
import { SheetCellContext, useSheetCell } from './components/SheetCellContext';
import { useUpdates } from './hooks/useUpdates';
import useStyle from './style';
import type {
  ColumnType,
  DataColumnType,
  OperatorColumnType,
  RenderColumnType,
  SheetCellContextValue,
  SheetDataCellRenderArgs,
  SheetProps,
} from './types';
import { validateData } from './utils/validate';
import * as Weigets from './weiget';

type Align = 'center' | 'start' | 'end';
type TableColumnType<RecordType> = Exclude<TableProps<RecordType>['columns'], undefined>[number];

export interface SheetRef<RecordType> extends GetRef<typeof Table> {
  insertRow(index: number): void;

  deleteRow(index: number): void;

  validate(): Promise<RecordType[]>;
}

interface CellFrameProps<RecordType extends AnyObject> {
  prefixCls: string;
  record: RecordType;
  rowIndex: number;
  active: boolean;
  editable: boolean;
  error?: string;
  align?: Align | [Align, Align];
  validateTooltip?: boolean | Omit<TooltipProps, 'open' | 'title'>;
  children: React.ReactNode;
}

function normalizeAlign(align?: Align | [Align, Align]): [Align, Align] {
  if (isNil(align)) {
    return ['start', 'center'];
  }
  return Array.isArray(align) ? [align[0], align[1] ?? align[0]] : [align, align];
}

/** 单元格框架：Sheet 负责布局与状态，组件只负责内容。 */
function CellFrame<RecordType extends AnyObject>({
  prefixCls,
  record,
  rowIndex,
  active,
  editable,
  error,
  align,
  validateTooltip,
  children,
}: CellFrameProps<RecordType>) {
  const aligns = normalizeAlign(align);
  const content = (
    <div
      className={classNames(`${prefixCls}-cell-content`, {
        [`${prefixCls}-cell-content-editable`]: editable,
        [`${prefixCls}-cell-content-active`]: active,
        [`${prefixCls}-cell-content-error`]: Boolean(error),
        [`${prefixCls}-cell-align-x-${aligns[0]}`]: true,
        [`${prefixCls}-cell-align-y-${aligns[1]}`]: true,
      })}
    >
      {children}
    </div>
  );
  const wrappedContent =
    validateTooltip && error ? (
      <Tooltip
        rootClassName={`${prefixCls}-tip ${prefixCls}-tip-error`}
        {...(typeof validateTooltip === 'object' ? validateTooltip : {})}
        open={active}
        title={error}
      >
        {content}
      </Tooltip>
    ) : (
      content
    );
  const contextValue = useMemo<SheetCellContextValue<RecordType>>(
    () => ({ record, rowIndex, active, editable, error }),
    [record, rowIndex, active, editable, error],
  );
  return <SheetCellContext.Provider value={contextValue}>{wrappedContent}</SheetCellContext.Provider>;
}

function InternalSheet<RecordType extends AnyObject>(
  props: SheetProps<RecordType>,
  ref: React.Ref<SheetRef<RecordType>>,
) {
  const {
    columns,
    size,
    value: valueProp,
    onChange,
    rowKey,
    className,
    style,
    classNames: cns,
    styles,
    createNewKey,
    renderEmpty,
    validateTooltip,
    prefixCls: cusPrefixCls,
    onRowChange,
    onRowInsert,
    onRowDelete,
    ...tableProps
  } = props;

  // onRow 的行点击会与单元格选中/编辑交互冲突；业务侧请在 render 列内渲染并绑定点击。
  delete (tableProps as Record<string, unknown>).onRow;

  const value = valueProp ?? [];

  const [cellStatus, setCellStatus] = useState<Record<number, Record<number, string>>>(
    {} as Record<number, Record<number, string>>,
  );
  const validateDataMemoized = useMemoizedFn((newValue: RecordType[]) =>
    validateData({
      newValue,
      columns,
      setCellStatus,
    }),
  );

  useMount(() => void validateDataMemoized(value).catch(() => {}));

  const change = useMemoizedFn((newValue: RecordType[]) => {
    onChange?.(newValue);
    validateDataMemoized(newValue).catch(() => {});
  });

  const { updateCellByKey, updateCell, insertRow, deleteRow } = useUpdates({
    value,
    columns,
    rowKey,
    createNewKey,
    change,
    onRowChange,
    onRowInsert,
    onRowDelete,
  });

  const [activeCell, setActiveCell] = useState<{ rowIndex: number; columnIndex: number } | null>(null);
  const tableRef = useRef<GetRef<typeof Table>>(null);
  useClickAway(() => {
    setActiveCell(null);
  }, tableRef.current?.nativeElement);
  useImperativeHandle(
    ref,
    () => ({
      ...tableRef.current!,
      insertRow,
      deleteRow,
      validate: async () => {
        const error = await validateDataMemoized(value);
        if (error) {
          throw error;
        }
        return value;
      },
    }),
    [insertRow, deleteRow, validateDataMemoized, value],
  );

  const { getPrefixCls } = useContext(ConfigContext);
  const prefixCls = getPrefixCls('sheet', cusPrefixCls);
  const [hashId, cssVarCls] = useStyle(prefixCls);

  // 分页开启时 Table 回调拿到的是当前页索引，这里按 rowKey 映射回完整数据中的索引。
  const rowIndexByKey = useMemo(() => {
    const map = new Map<unknown, number>();
    value.forEach((item, index) => map.set(item[rowKey], index));
    return map;
  }, [value, rowKey]);
  const getRowIndex = useCallback(
    (record: RecordType, fallback: number) => rowIndexByKey.get(record[rowKey]) ?? fallback,
    [rowIndexByKey, rowKey],
  );

  const convertColumn = useCallback(
    (column: ColumnType<RecordType>, columnIndex: number): TableColumnType<RecordType> => {
      const isData = isNil(column.type) || column.type === 'data';
      const isRender = column.type === 'render';
      const dataColumn = isData ? (column as DataColumnType<RecordType, keyof RecordType>) : undefined;
      const dataIndex = dataColumn ? dataColumn.dataIndex : rowKey;
      const key = column.key ?? (dataColumn ? String(dataIndex) : undefined);
      const resolveEditable = (record: RecordType, index: number): boolean => {
        // 没有 render 时用 Sheet.Text 只读展示，不参与编辑。
        if (!dataColumn?.render) {
          return false;
        }
        const { editable } = dataColumn;
        return typeof editable === 'function' ? editable(record, index) : editable ?? false;
      };

      return {
        title: column.title,
        width: column.width,
        minWidth: column.minWidth,
        fixed: column.fixed,
        key,
        dataIndex: dataIndex as string,
        onHeaderCell: () => ({
          className: classNames({
            [`${prefixCls}-th-status-error`]: Boolean(cellStatus[columnIndex]),
          }),
        }),
        onCell: (record: RecordType, rowIndex) => {
          if (!record || isNil(rowIndex)) {
            return {};
          }
          const index = getRowIndex(record, rowIndex);
          if (isData) {
            const editable = resolveEditable(record, index);
            return {
              className: classNames(`${prefixCls}-cell`, `${prefixCls}-cell-data`),
              ...(editable
                ? {
                    onMouseDown: () => setActiveCell({ columnIndex, rowIndex: index }),
                    onFocusCapture: () => setActiveCell({ columnIndex, rowIndex: index }),
                  }
                : {}),
            };
          }
          return {
            className: classNames(
              `${prefixCls}-cell`,
              isRender ? `${prefixCls}-cell-render` : `${prefixCls}-cell-operator`,
            ),
          };
        },
        render: (_: unknown, record: RecordType, rowIndex: number) => {
          const index = getRowIndex(record, rowIndex);
          if (dataColumn) {
            const error = cellStatus[columnIndex]?.[index];
            const editable = resolveEditable(record, index);
            const active = editable && activeCell?.columnIndex === columnIndex && activeCell.rowIndex === index;
            const args: SheetDataCellRenderArgs<RecordType, RecordType[keyof RecordType]> = {
              record,
              rowIndex: index,
              active,
              editable,
              error,
              value: record[dataColumn.dataIndex],
              onChange: (nextValue) => updateCellByKey(index, dataColumn.dataIndex, nextValue),
            };
            const content = dataColumn.render ? (
              (dataColumn.render as (renderArgs: typeof args) => React.ReactNode)(args)
            ) : (
              <Weigets.Text value={args.value} />
            );
            return (
              <CellFrame
                prefixCls={prefixCls}
                record={record}
                rowIndex={index}
                active={active}
                editable={editable}
                error={error}
                align={column.align}
                validateTooltip={validateTooltip}
              >
                {content}
              </CellFrame>
            );
          }

          const content = isRender
            ? (column as RenderColumnType<RecordType>).render({ record, rowIndex: index })
            : (column as OperatorColumnType<RecordType>).render?.({
                record,
                rowIndex: index,
                actions: { insertRow, deleteRow, updateCell },
              }) ?? <OperatorColumn index={index} insertRow={insertRow} deleteRow={deleteRow} />;

          return (
            <CellFrame
              prefixCls={prefixCls}
              record={record}
              rowIndex={index}
              active={false}
              editable={false}
              align={column.align}
            >
              {content}
            </CellFrame>
          );
        },
      };
    },
    [
      activeCell,
      cellStatus,
      deleteRow,
      getRowIndex,
      insertRow,
      prefixCls,
      rowKey,
      updateCell,
      updateCellByKey,
      validateTooltip,
    ],
  );

  const realColumns = useMemo<TableProps<RecordType>['columns']>(
    () => columns.map(convertColumn),
    [columns, convertColumn],
  );

  const realRenderEmpty: GetProp<typeof ConfigProvider, 'renderEmpty'> = useCallback(
    (componentName) => {
      if (componentName === 'Table') {
        return renderEmpty ? (
          renderEmpty({ insertRow: insertRow.bind(null, null) })
        ) : (
          <Empty insertRow={insertRow.bind(null, null)} />
        );
      }
    },
    [renderEmpty, insertRow],
  );

  const { status: contextStatus, hasFeedback } = React.useContext(FormItemInputContext);
  return (
    <ConfigProvider componentSize={size} renderEmpty={realRenderEmpty}>
      <FormItemInputContext.Provider value={emptyObject}>
        <Table<RecordType>
          bordered
          {...tableProps}
          rowKey={rowKey}
          ref={tableRef}
          dataSource={value}
          columns={realColumns}
          className={classNames(
            cssVarCls,
            hashId,
            getStatusClassNames(prefixCls, contextStatus, hasFeedback),
            className,
          )}
          style={style}
          styles={styles}
          classNames={cns}
          prefixCls={prefixCls}
        />
      </FormItemInputContext.Provider>
    </ConfigProvider>
  );
}

const emptyObject = {};

const Sheet = React.forwardRef(InternalSheet) as unknown as SheetComponent;

type WeigetsTypes = typeof Weigets;

interface SheetComponent extends WeigetsTypes {
  <RecordType extends AnyObject>(
    props: SheetProps<RecordType> & { ref?: React.Ref<SheetRef<RecordType>> },
  ): React.ReactElement;
}

Object.assign(Sheet, Weigets);

export type {
  ColumnType,
  DataColumnType,
  GenerateRowValueOptions,
  OperatorColumnType,
  RenderColumnType,
  SheetCellContextValue,
  SheetDataCellProps,
  SheetDataCellRenderArgs,
  SheetOperatorActions,
  SheetOperatorCellRenderArgs,
  SheetProps,
  SheetRenderCellArgs,
  SheetTableProps,
} from './types';
export { useSheetCell };

export default Sheet;
