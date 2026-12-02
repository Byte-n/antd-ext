import genAlignStyle from '@byte.n/antd-ext/Sheet/style/genAlignStyle';
import genTooltipStyle from '@byte.n/antd-ext/Sheet/style/genTooltipStyle';
import { FullToken, GenerateStyle, genStyleHooks, GetDefaultToken } from 'antd/es/theme/internal';

/**
 * Sheet 组件的自定义 Token
 * 可在 ConfigProvider 中通过 theme.components.Sheet 来定制
 */
export interface ComponentToken {}

export interface SheetToken extends FullToken<'Sheet'> {}

const createStyle: GenerateStyle<SheetToken> = (token: FullToken<'Sheet'>) => {
  const { componentCls, antCls, colorErrorBgHover, colorSuccessBgHover, colorWarningBgHover, colorErrorBgActive } =
    token;
  return {
    // 单元格框架由 Sheet 负责：td 不承担 padding，内容槽统一布局。
    [componentCls]: {
      [`${componentCls}-tbody>tr${componentCls}-row>td${componentCls}-cell`]: {
        height: 0,
        padding: 0,
      },
      [`${componentCls}-thead>tr>th${componentCls}-cell`]: [
        genStatusStyle(token, { status: 'success', background: colorSuccessBgHover }),
        genStatusStyle(token, { status: 'warning', background: colorWarningBgHover }),
        genStatusStyle(token, { status: 'error', background: colorErrorBgActive }),
      ],
    },

    // 内容槽：唯一的布局与对齐入口。
    [`${componentCls}-cell-content`]: {
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      height: '100%',
      minWidth: 0,
      overflow: 'hidden',
      ...genAlignStyle(componentCls),

      // 单元格激活态已表达焦点，内联控件的 borderless 焦点描边是重复的，统一去掉。
      [`& :is(
        ${antCls}-select-borderless,
        ${antCls}-input-borderless,
        ${antCls}-input-number-borderless,
        ${antCls}-picker-borderless,
        ${antCls}-mentions-borderless
      ):is(:focus-visible, :has(:focus-visible))`]: {
        outline: 'none !important',
      },
    },

    // 根据 Sheet 尺寸调整内容槽内边距。
    [`${componentCls}-wrapper ${componentCls}`]: {
      [`${componentCls}-tbody>tr>td ${componentCls}-cell-content`]: {
        paddingBlock: 'var(--ant-table-cell-padding-block)',
        paddingInline: 'var(--ant-table-cell-padding-inline)',
      },

      [`&${componentCls}-small`]: {
        [`${componentCls}-tbody>tr>td ${componentCls}-cell-content`]: {
          paddingBlock: 'var(--ant-table-cell-padding-block-sm)',
          paddingInline: 'var(--ant-table-cell-padding-inline-sm)',
        },
      },

      [`&${componentCls}-middle`]: {
        [`${componentCls}-tbody>tr>td ${componentCls}-cell-content`]: {
          paddingBlock: 'var(--ant-table-cell-padding-block-md)',
          paddingInline: 'var(--ant-table-cell-padding-inline-md)',
        },
      },
    },

    // 单元格状态：选中、校验/保存错误、保存中。
    [`${componentCls}-cell-content-active`]: {
      boxShadow: 'inset 0 0 0 1px var(--ant-color-primary)',
    },
    [`${componentCls}-cell-content-error`]: {
      background: colorErrorBgHover,
    },
    ...genTooltipStyle(token),
  };
};

const prepareComponentToken: GetDefaultToken<'Sheet'> = () => ({});

export default genStyleHooks('Sheet', (token) => createStyle(token), prepareComponentToken);

const genStatusStyle = (
  token: FullToken<'Sheet'>,
  options: {
    status: string;
    background: string;
  },
) => ({
  [`&${token.componentCls}-th-status-${options.status}`]: {
    background: options.background,
  },
});
