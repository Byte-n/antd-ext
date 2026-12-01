---
category: Components
group:
  title: 其他
  order: 5
title: EnhancedApp
subtitle: 增强应用容器
description: 提供增强功能的应用容器组件，支持动态渲染模态框等功能。
---

# EnhancedApp 增强应用容器

提供增强功能的应用容器组件，支持动态渲染模态框等功能。内部使用 [async-modal-render](https://byte-n.github.io/async-modal-render) 实现弹窗的 Promise 化管理。

## 何时使用

- 需要在应用中动态渲染模态框时
- 需要简化模态框管理逻辑时
- 以`async/await`方式处理弹窗交互并获取返回值

## 代码演示

### 基础用法

最基本的用法，展示如何使用 EnhancedApp 组件以及 useApp hook 来动态渲染模态框。

<code src="./demo/basic.tsx"></code>

## API

### EnhancedApp

EnhancedApp 继承自 Ant Design 的 AppProps。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| AsyncModalRender | async-modal-render 配置。开启 animation 后渲染时需通过 `openField` 指定控制显隐的 prop | `AsyncModalRenderConfig` | `{ animation: true }` | - |
| - | 支持所有 Ant Design App 组件的属性 | `AppProps` | - | - |

### EnhancedApp.useApp()

获取应用上下文中的增强功能，返回 Ant Design App 上下文与 async-modal-render 上下文的合集。

```typescript
const { render, renderFactory, renderQuiet, message } = EnhancedApp.useApp();
```

| 返回值 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| destroy | 销毁持久化弹窗 | `AsyncModalDestroy` | - |
| message | 消息提示方法 | `MessageInstance` | - |
| modal | 对话框方法 | `ModalStaticFunctions` | - |
| notification | 通知提醒方法 | `NotificationInstance` | - |
| render | 动态渲染模态框并返回 Promise | `ContextAsyncModalRender` | - |
| renderFactory | 创建可复用的模态框渲染函数 | `ContextAsyncModalRenderFactory` | - |
| renderPersistent | 持久化渲染，关闭时不销毁 | `ContextAsyncModalRenderPersistent` | - |
| renderPersistentFactory | 创建持久化渲染工厂函数 | `ContextAsyncModalRenderPersistentFactory` | - |
| renderQuiet | 静默渲染，取消时返回 `undefined` 而非抛错 | `ContextAsyncModalRenderQuiet` | - |
| renderQuietFactory | 创建静默渲染工厂函数 | `ContextAsyncModalRenderQuietFactory` | - |

### EnhancedApp.useAsyncModalRender()

Hook 方式使用 async-modal-render，适用于未使用 EnhancedApp 包裹的场景。需要自行将返回的 `holder` 渲染到组件树中。默认开启弹窗显隐生命周期。

```typescript
const { render, holder } = EnhancedApp.useAsyncModalRender();

return (
  <>
    <Button onClick={() => render(Comp, props, { openField: 'open' })}>打开</Button>
    {holder}
  </>
);
```

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| animation | 是否开启弹窗显隐生命周期，以保留弹窗组件自身的进场/退场动画 | `boolean` | true | - |

### render

用于动态渲染模态框的函数，用户点击确定时 Promise resolve，点击取消时 reject。

```typescript
const result = await render(Comp, props, { openField: 'open' });
```

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| Comp | 要渲染的组件，需符合 `AsyncModalProps` | `React.ComponentType<D>` | - | - |
| props | 传递给组件的属性 | `ComputeAsyncModalProps<D>` | - | - |
| options | 渲染配置 | `AsyncModalRenderOptions<D>` | - | - |

`options` 常用配置：

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| destroyStrategy | 销毁策略，`hook` 跟随调用方组件卸载销毁，`context` 跟随 Provider 销毁 | `'hook' \| 'context'` | `context` | - |
| openField | 控制弹窗显隐的 prop 名，需与 `modalAnimation` 配合使用 | `string` | - | - |
| persistent | 持久化 key，关闭时不销毁，下次使用相同 key 打开时恢复状态 | `string` | - | - |
| quiet | 静默模式，取消时返回 `undefined` 而非抛错 | `boolean` | false | - |

| 返回值 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| Promise | 返回模态框操作结果的 Promise，并携带 `destroyModal` 方法 | `Promise<D['onOk'] extends (v: infer R) => void ? R : never> & { destroyModal: VoidFunction }` | - |

取消时默认抛出 `AsyncModalRenderCancelError`，可通过 `instanceof` 判断：

```typescript
import { AsyncModalRenderCancelError } from '@byte.n/antd-ext';

try {
  await render(Comp, props);
} catch (error) {
  if (error instanceof AsyncModalRenderCancelError) {
    // 用户取消
  }
}
```

### renderFactory

用于创建可复用的模态框渲染函数。

```typescript
const showModal = renderFactory(Comp, props);
// 使用
const result = await showModal();
```

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| Comp | 要渲染的组件，需符合 `AsyncModalProps` | `React.ComponentType<D>` | - | - |
| props | 传递给组件的属性 | `ComputeAsyncModalProps<D>` | - | - |
| options | 渲染配置 | `AsyncModalRenderOptions<D>` | - | - |

| 返回值 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| Function | 返回一个可复用的模态框渲染函数，并携带 `destroyModal` 方法 | `RenderFactory<D>` | - |

### renderQuiet / renderPersistent / destroy

完整用法请参考 [async-modal-render 文档](https://byte-n.github.io/async-modal-render)。相关 TS 类型已从 `@byte.n/antd-ext` 统一导出。