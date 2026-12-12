import { Children, cloneElement, isValidElement, type ElementType, type ReactElement, type ReactNode } from 'react';

/** Metni kelime kelime <span class="w"> içine böler; <em> içine iner, <br>'yi korur. */
function splitNode(node: ReactNode, key: string): ReactNode {
  if (typeof node === 'string') {
    return node.split(/(\s+)/).map((part, i) =>
      /^\s+$/.test(part) || part === '' ? part : (
        <span key={`${key}-${i}`} className="w">
          {part}
        </span>
      )
    );
  }
  if (isValidElement(node)) {
    const el = node as ReactElement<{ children?: ReactNode }>;
    if (el.type === 'br' || el.props.children === undefined) return el;
    return cloneElement(el, { key }, Children.map(el.props.children, (c, i) => splitNode(c, `${key}-${i}`)));
  }
  return node;
}

interface SplitProps {
  as?: ElementType;
  className?: string;
  id?: string;
  children: ReactNode;
}

/** Kaydırınca kelime kelime beliren başlık (GSAP, HomeMotion içinde). */
export function Split({ as: Tag = 'h2', className = '', id, children }: SplitProps) {
  return (
    <Tag id={id} className={`split ${className}`}>
      {Children.map(children, (c, i) => splitNode(c, String(i)))}
    </Tag>
  );
}
