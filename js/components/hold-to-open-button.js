// A button that only fires after being held down, so the child does not open
// the Parent Corner by accident.
import { h } from '../dom-helpers.js';

export function holdToOpenButton(label, onOpen, holdMs = 3000) {
  const fill = h('span', { class: 'hold-fill' });
  const button = h('button', { class: 'hold-button', type: 'button' }, fill, h('span', { class: 'hold-label' }, label));
  let timer = null;

  const cancel = () => {
    clearTimeout(timer);
    timer = null;
    fill.style.transition = 'none';
    fill.style.width = '0';
  };

  const start = (event) => {
    event.preventDefault();
    cancel();
    void fill.offsetWidth;
    fill.style.transition = `width ${holdMs}ms linear`;
    fill.style.width = '100%';
    timer = setTimeout(() => { cancel(); onOpen(); }, holdMs);
  };

  button.addEventListener('pointerdown', start);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((name) => button.addEventListener(name, cancel));
  button.addEventListener('contextmenu', (event) => event.preventDefault());
  return button;
}
