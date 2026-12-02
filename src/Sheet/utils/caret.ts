const TEXT_INPUT_TYPES = ['text', 'search', 'tel', 'url', 'password', 'email'];

/**
 * 获取可进行文本选区的输入控件
 */
export function getTextControl(target: EventTarget | null): HTMLInputElement | HTMLTextAreaElement | null {
  if (target instanceof HTMLTextAreaElement) {
    return target;
  }
  if (target instanceof HTMLInputElement && TEXT_INPUT_TYPES.includes(target.type)) {
    return target;
  }
  return null;
}

/**
 * 根据点击的横坐标计算输入框内光标的字符下标。
 * 浏览器无法通过 `caretPositionFromPoint` 定位输入框内部的文本，这里用 canvas 按实际字体宽度测量。
 */
export function getCaretOffsetByPoint(control: HTMLInputElement | HTMLTextAreaElement, clientX: number): number {
  const { value } = control;
  if (!value) {
    return 0;
  }
  // 多行输入框存在换行与滚动，计算过于复杂，直接回退到文本末尾
  if (control instanceof HTMLTextAreaElement) {
    return value.length;
  }
  const win = control.ownerDocument.defaultView;
  const context = control.ownerDocument.createElement('canvas').getContext('2d');
  if (!win || !context) {
    return value.length;
  }
  const style = win.getComputedStyle(control);
  context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  try {
    // letter-spacing 会影响文本宽度（Chrome 99+ 支持 canvas 的 letterSpacing）
    (context as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing =
      style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
  } catch {
    // 忽略不支持 letterSpacing 的环境
  }
  const rect = control.getBoundingClientRect();
  const paddingLeft = Number.parseFloat(style.paddingLeft) || 0;
  const paddingRight = Number.parseFloat(style.paddingRight) || 0;
  const textWidth = context.measureText(value).width;
  let textLeft = rect.left + paddingLeft;
  if (style.textAlign === 'right' || style.textAlign === 'end') {
    textLeft = rect.right - paddingRight - textWidth;
  } else if (style.textAlign === 'center') {
    const contentWidth = rect.width - paddingLeft - paddingRight;
    textLeft = rect.left + paddingLeft + (contentWidth - textWidth) / 2;
  }
  const x = clientX - textLeft + control.scrollLeft;
  const measure = (length: number) => context.measureText(value.slice(0, length)).width;
  // 文本宽度随下标单调不减，二分查找最接近点击位置的光标下标
  let low = 0;
  let high = value.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (measure(mid) <= x) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }
  if (low < value.length && Math.abs(measure(low + 1) - x) < Math.abs(measure(low) - x)) {
    return low + 1;
  }
  return low;
}