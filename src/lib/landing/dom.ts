/** The layout switches from phone/tablet to desktop here (matches the 899px media query). */
export const isWide = (): boolean => window.innerWidth >= 900;

export const pageTop = (el: Element): number => el.getBoundingClientRect().top + window.scrollY;

export function find<T extends Element = HTMLElement>(root: ParentNode, selector: string): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Landing page: ${selector} is missing`);
  return el;
}

export const findAll = <T extends Element = HTMLElement>(root: ParentNode, selector: string): T[] => [
  ...root.querySelectorAll<T>(selector),
];

type Written = Partial<Record<string, string>>;
const written = new WeakMap<Element, Written>();

/** Set an inline style only when it changed, so scrolling writes as little as possible. */
export function put(
  el: HTMLElement,
  prop: 'transform' | 'opacity' | 'visibility' | 'pointerEvents' | 'zIndex',
  value: string | number
): void {
  let last = written.get(el);
  if (!last) written.set(el, (last = {}));
  const next = String(value);
  if (last[prop] === next) return;
  last[prop] = next;
  el.style[prop] = next;
}

export const move = (x: number, y: number): string => `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
