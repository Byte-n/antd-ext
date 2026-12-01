import { App, AppProps } from 'antd';
import {
  AsyncModalRenderProvider,
  useAsyncModalRender as useAsyncModalRenderBase,
  useAsyncModalRenderContext,
  type AsyncModalContext,
  type AsyncModalRenderConfig,
} from 'async-modal-render';
import React, { PropsWithChildren } from 'react';

export interface EnhancedAppProps extends AppProps {
  /**
   * async-modal-render 配置
   *
   * 开启 animation 后，调用 render 渲染弹窗时需通过 `openField` 指定控制显隐的 prop
   * @default { animation: true }
   */
  AsyncModalRender?: AsyncModalRenderConfig;
}

/**
 * `EnhancedApp.useApp()` 的返回值
 * 包含 Ant Design App 上下文与 async-modal-render 上下文
 */
export type EnhancedAppContext = ReturnType<typeof App.useApp> & AsyncModalContext;

function EnhancedApp(props: PropsWithChildren<EnhancedAppProps>) {
  const { children, AsyncModalRender: asyncModalRender, ...rest } = props;
  const animation = asyncModalRender?.animation ?? true;
  return (
    <App {...rest}>
      <AsyncModalRenderProvider animation={animation}>{children}</AsyncModalRenderProvider>
    </App>
  );
}

/**
 * 获取应用上下文中的增强功能
 * 包含 Ant Design App 的 message/notification/modal，以及 async-modal-render 的 render 等方法
 */
const useApp = (): EnhancedAppContext => {
  const app = App.useApp();
  const modalRender = useAsyncModalRenderContext();
  return { ...app, ...modalRender };
};

/**
 * 在组件内使用 async-modal-render 的 Hook 方式渲染弹窗
 * 默认开启弹窗显隐生命周期，需要自行将返回的 holder 渲染到组件树中
 */
const useAsyncModalRender = (config?: AsyncModalRenderConfig) =>
  useAsyncModalRenderBase({ animation: true, ...config });

EnhancedApp.useAsyncModalRender = useAsyncModalRender;
EnhancedApp.useApp = useApp;

export default EnhancedApp as typeof EnhancedApp & {
  useApp: typeof useApp;
  useAsyncModalRender: typeof useAsyncModalRender;
};

export { useAsyncModalRender };

// 导出 EnhancedApp 对外 API 中使用到的 async-modal-render 类型
export type {
  AsyncModalContext,
  AsyncModalDestroy,
  AsyncModalDestroyOptions,
  AsyncModalProps,
  AsyncModalRender,
  AsyncModalRenderConfig,
  AsyncModalRenderFactory,
  AsyncModalRenderOptions,
  AsyncModalRenderPersistent,
  AsyncModalRenderPersistentFactory,
  AsyncModalRenderQuiet,
  AsyncModalRenderQuietFactory,
  ComputeAsyncModalProps,
  ContextAsyncModalRender,
  ContextAsyncModalRenderFactory,
  ContextAsyncModalRenderOptions,
  ContextAsyncModalRenderPersistent,
  ContextAsyncModalRenderPersistentFactory,
  ContextAsyncModalRenderQuiet,
  ContextAsyncModalRenderQuietFactory,
  RenderFactory,
  UseAsyncModalRenderReturn,
} from 'async-modal-render';
