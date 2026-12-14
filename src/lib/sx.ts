import type { CSSProperties } from 'react';

/** Turns a CSS declaration string ("color: red; margin-top: 4px") into a React style object.
 *  The screens build some styles as strings at runtime, so this keeps them working in React. */
export function sx(input: string | CSSProperties | null | undefined): CSSProperties | undefined {
  if (!input) return undefined;
  if (typeof input !== 'string') return input;
  const out: Record<string, string> = {};
  for (const decl of input.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const key = decl.slice(0, i).trim();
    const value = decl.slice(i + 1).trim();
    if (!key) continue;
    out[key.startsWith('--') ? key : key.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = value;
  }
  return out as CSSProperties;
}
