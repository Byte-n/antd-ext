---
category: Components
group:
  title: 数据展示
  order: 4
title: Sheet
subtitle: 受控可编辑表格
description: 受控可编辑表格；Sheet 负责单元格框架，组件只负责内容与值。
---

# Sheet 受控可编辑表格

Sheet 是受控可编辑表格：

- 行数据由 `value` / `onChange` 驱动，没有内部数据状态；
- Sheet 负责单元格框架：内边距、对齐、选中/校验错误状态；
- 数据单元格只负责 `value` / `onChange` 的内容，不接收布局类名；
- 只读展示和动作按钮使用 `render` 列；
- 保存只有一条路径：`onRowChange`。

## 何时使用

- 需要在一个表格中编辑大量数据，同时保持统一的单元格布局；
- 单元格内容需要自定义业务组件，但不希望每个组件自己处理 padding、对齐和错误状态；
- 需要按行提交保存（`onRowChange`），并由调用方统一处理接口和版本。

## 核心概念

1. **Frame / Content 分离**：`td` 只提供单元格边界，`.ant-sheet-cell-content` 统一承担 padding、对齐和状态；组件只渲染内容。
2. **受控数据列**：数据列是 `value` / `onChange` 的受控组件，Sheet 负责更新行数据、校验并触发 `onRowChange`。
3. **列类型**：`data`（可编辑值）、`render`（只读展示/动作）、`operator`（操作列）。
4. **单元格上下文**：数据列的 `render` 直接接收 `record`、`rowIndex`、`active`、`editable`、校验 `error`；深层组件也可以用 `useSheetCell`。
5. **Sheet.\* 控件**：`Sheet.Input` / `Sheet.Select` / `Sheet.DatePicker` 等默认 borderless、100% 宽，统一单元格内的控件外观。
6. **单一保存路径**：单元格 `onChange` → Sheet 更新行 → `onRowChange` → 调用方保存。

## 代码演示

### 基础用法

受控数据列通过 `render` 返回 `Sheet.Input` / `Sheet.InputNumber`；`value` 由 `dataIndex` 推导。

<code src="./demo/basic.tsx"></code>

### 自定义单元格

使用 `Sheet.Select` 等 Sheet 控件作为数据列，不需要自己处理单元格样式。

<code src="./demo/custom-cell.tsx"></code>

### 所有输入组件

展示各类输入组件在单元格中的用法。需要统一外观时优先使用 `Sheet.*` 控件。

<code src="./demo/all-inputs.tsx"></code>

### 行级事件

`onRowChange` 拿到变化后的整行和变化前的行，适合按行防抖保存。

<code src="./demo/row-events.tsx"></code>

### 透传 Table 属性

Sheet 将未占用的 `TableProps` 透传给底层 Table，例如 `scroll`、`pagination`、`rowClassName`、`loading`、`locale`。

> `onRow` 不开放：行级点击会与单元格的选中/编辑交互冲突。需要响应单元格点击时，请用数据列的 `render` 或 `type: 'render'` 列渲染自定义内容，并在内容上绑定点击事件。

<code src="./demo/table-props.tsx"></code>

### 单元格上下文

数据列的 `render` 参数直接包含当前行 `record`、行索引和单元格状态。

<code src="./demo/complex-cell.tsx"></code>

### 数据验证

在数据列配置 `rule`，Sheet 负责校验、错误背景和 `SheetRef.validate()`。

<code src="./demo/validation.tsx"></code>

### 空状态

通过 `renderEmpty` 自定义空表格内容。

<code src="./demo/empty-state.tsx"></code>

### 尺寸与对齐

`size` 控制单元格内边距，列的 `align` 控制内容对齐。

<code src="./demo/size-align.tsx"></code>

### 操作列

使用 `type: 'operator'` 的列渲染默认的插入/删除操作。

<code src="./demo/operator.tsx"></code>

### 自定义操作列

操作列的 `render` 会收到当前行、行索引和行操作（`insertRow` / `deleteRow` / `updateCell`）。

<code src="./demo/custom-operator-col.tsx"></code>

### 表单集成

使用 `Sheet.FormItem` 集成到 Ant Design Form。

<code src="./demo/form.tsx"></code>

### 其他输入组件

- 单选：<code src="./demo/radio.tsx"></code>
- 复选框组：<code src="./demo/checkbox-group.tsx"></code>
- 新增行默认值：<code src="./demo/default-value.tsx"></code>

## API

### Sheet

| 参数                                    | 说明                                                  | 类型                                              | 默认值 |
| --------------------------------------- | ----------------------------------------------------- | ------------------------------------------------- | ------ |
| value                                   | 受控行数据                                            | `RecordType[]`                                    | `[]`   |
| onChange                                | 行数据变化回调                                        | `(value: RecordType[]) => void`                   | -      |
| columns                                 | 列配置                                                | `ColumnType<RecordType>[]`                        | -      |
| rowKey                                  | 行唯一标识字段                                        | `keyof RecordType`                                | -      |
| createNewKey                            | 新增行的唯一键生成函数                                | `(opts, value) => RecordType[RowKey]`             | -      |
| onRowChange                             | 行数据变化时触发，适合按行保存                        | `(record, prevRecord, index) => void`             | -      |
| onRowInsert                             | 新增行时触发                                          | `(record, index) => void`                         | -      |
| onRowDelete                             | 删除行时触发                                          | `(record, index) => void`                         | -      |
| renderEmpty                             | 自定义空状态                                          | `(props: { insertRow: () => void }) => ReactNode` | -      |
| validateTooltip                         | 错误 Tooltip 配置                                     | `boolean \| TooltipProps`                         | -      |
| size                                    | 表格尺寸                                              | `'small' \| 'middle' \| 'large'`                  | -      |
| className / style / classNames / styles | 表格类名与样式                                        | 同 antd Table                                     | -      |
| prefixCls                               | 自定义前缀                                            | `string`                                          | -      |
| ref                                     | 表格引用，支持 `insertRow` / `deleteRow` / `validate` | `SheetRef`                                        | -      |

> 除上表参数外，Sheet 支持透传 antd `TableProps`（已排除 `columns`、`dataSource`、`rowKey`、`size`、`className`、`style`、`classNames`、`styles`、`prefixCls`、`onChange`、`onRow`）。

### 列类型

#### 数据列（data）

```ts
{
  type?: 'data';
  key?: string;
  dataIndex: keyof RecordType;
  editable?: boolean | ((record: RecordType, rowIndex: number) => boolean);
  render?: (args: SheetDataCellRenderArgs<RecordType, Value>) => ReactNode;
  rule?: Rule;
  generateRowValue?: (opts, value) => Value;
  title?: ReactNode;
  width?: number;
  minWidth?: number;
  fixed?: 'left' | 'right' | boolean;
  align?: 'start' | 'center' | 'end' | [Align, Align];
}
```

`render` 参数：

```ts
interface SheetDataCellRenderArgs<RecordType, Value> {
  value: Value | undefined;
  onChange: (value: Value | undefined) => void;
  record: RecordType;
  rowIndex: number;
  active: boolean;
  editable: boolean;
  error?: string; // 仅 Sheet 校验错误
}
```

- `editable` 默认 `false`，且只对传了 `render` 的数据列生效；传函数时按行求值。不可编辑的行点击不进入激活态，也不显示悬停提示，`render` 应据此禁用控件（如 `disabled={!editable}`）。
- 可编辑单元格悬停时显示弱化的激活描边，作为“可编辑”提示。
- 不传 `render` 时默认使用 `Sheet.Text` 只读展示，此时单元格始终不可编辑；
- `render` 内不能使用 hooks；需要状态/副作用时返回一个组件；
- 嵌套字段请先映射为扁平编辑行，Sheet 不内置路径语法。

#### 渲染列（render）

```ts
{
  type: 'render';
  key: string;
  render: (args: { record: RecordType; rowIndex: number }) => ReactNode;
  title?: ReactNode;
  width?: number;
  minWidth?: number;
  fixed?: 'left' | 'right' | boolean;
  align?: ...;
}
```

用于只读展示、Tag、按钮和确认动作；不参与 `value/onChange` 与 `onRowChange`。

#### 操作列（operator）

```ts
{
  type: 'operator';
  key: string;
  render?: (args: {
    record: RecordType;
    rowIndex: number;
    actions: {
      insertRow: (prevIndex: number | null, value?: Partial<RecordType>) => void;
      deleteRow: (index: number) => void;
      updateCell: (index: number, data: Partial<RecordType>) => void;
    };
  }) => ReactNode;
}
```

不传 `render` 时渲染默认的插入/删除按钮。

### 数据单元格 render

```tsx | pure
{
  dataIndex: 'name',
  editable: (record) => record.status !== 'locked',
  render: ({ value, onChange, editable }) => (
    <Sheet.Input value={value} onChange={onChange} disabled={!editable} />
  ),
}
```

- `render` 在 Sheet 渲染过程中调用，不能直接使用 hooks；
- 需要 hooks/本地状态时返回一个组件，例如 `render: (args) => <MyCell {...args} />`；
- `Sheet.*` 控件自身管理状态；
- 不要给内容组件传 Sheet 的布局类名；frame 由 Sheet 负责。

### 单元格上下文

```ts
const { record, rowIndex, active, editable, error } = useSheetCell<RecordType>();
```

| 字段     | 说明                            |
| -------- | ------------------------------- |
| record   | 当前行完整数据                  |
| rowIndex | 当前行在完整 `value` 中的索引   |
| active   | 当前单元格是否处于选中/编辑状态 |
| editable | 当前行该列是否允许编辑          |
| error    | Sheet 校验错误                  |

`useSheetCell` 用于 `render` 返回的深层组件；顶层 `render` 参数已经包含这些字段。

### Sheet.\* 控件

| 组件                                      | 说明                                 |
| ----------------------------------------- | ------------------------------------ |
| `Sheet.AutoComplete`                      | 自动完成，默认 borderless、100% 宽   |
| `Sheet.Cascader`                          | 级联选择，默认 borderless、100% 宽   |
| `Sheet.CheckBox` / `Sheet.CheckBox.Group` | 复选框/复选组                        |
| `Sheet.ColorPicker`                       | 颜色选择器，无边框、100% 宽          |
| `Sheet.DatePicker`                        | 日期选择器，默认 borderless、100% 宽 |
| `Sheet.Input`                             | 单行输入，borderless、100% 宽        |
| `Sheet.InputNumber`                       | 数字输入                             |
| `Sheet.Mentions`                          | 提及，默认 borderless、100% 宽       |
| `Sheet.Radio` / `Sheet.Radio.Group`       | 单选/单选组                          |
| `Sheet.Rate`                              | 评分                                 |
| `Sheet.Select`                            | 选择器，默认 borderless、100% 宽     |
| `Sheet.Slider`                            | 滑动输入                             |
| `Sheet.Switch`                            | 开关                                 |
| `Sheet.Text`                              | 只读文本                             |
| `Sheet.TimePicker`                        | 时间选择器，默认 borderless、100% 宽 |
| `Sheet.TreeSelect`                        | 树选择，默认 borderless、100% 宽     |

使用裸 antd 控件时，需要自行 `variant="borderless"` 并处理宽度；推荐优先使用 Sheet.\* 控件。

### Sheet.FormItem

集成 Ant Design Form：

```tsx | pure
<Sheet.FormItem name="items" rowKey="id" columns={columns} createNewKey={() => crypto.randomUUID()} />
```

Props 继承自 `Form.Item`（除 `rules`）和 `Sheet`。

### SheetRef

```ts
interface SheetRef<RecordType> {
  insertRow(index: number): void;
  deleteRow(index: number): void;
  validate(): Promise<RecordType[]>;
}
```

### 保存约定

- 数据列 `onChange` 只改行数据，不直接调接口；
- `onRowChange` 负责触发保存，调用方自行防抖、diff 和提交；
- 保存 pending / 保存错误由调用方在 `render` 闭包中持有（例如禁用控件、设置 `status`）；Sheet 只提供校验错误；
- 动作单元格使用 `type: 'render'`，按钮直接调用对应接口，不参与 `onRowChange`。
