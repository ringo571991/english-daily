// Places on a picture, given as [left, top, width, height] in % of the picture.
import { h } from '../dom-helpers.js';

function area([left, top, width, height]) {
  return { left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` };
}

export function targetSpot(target, index, onTap) {
  return h('button', {
    class: 'spot', style: area(target.at), 'aria-label': `Vị trí ${index + 1}`,
    onclick: (event) => onTap(target, event.currentTarget),
  });
}

// What stays on the picture after a right answer: colour inside the lines, or a name tag.
export function spotMark(target, token) {
  if (!target.mask) return h('span', { class: 'spot-mark', style: area(target.at) }, h('b', {}, token.text));
  const mask = `url("${target.mask}") center / 100% 100% no-repeat`;
  return h('span', {
    class: 'spot-mark is-colour',
    style: { ...area(target.at), background: token.color, webkitMask: mask, mask },
  });
}
