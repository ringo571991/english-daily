// 'He **is** running' → the starred part in colour.
import { h } from '../dom-helpers.js';

export function highlighted(line) {
  return line.split('**').map((part, i) => (i % 2 ? h('strong', { class: 'grammar-mark' }, part) : part));
}

export const plainText = (line) => line.replaceAll('**', '');
