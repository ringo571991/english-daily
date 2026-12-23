// Answer buttons in random order, but A, B, C (letters printed under pictures) stay in order. A wrong button shakes and switches off.
import { h, shuffle, shakeElement } from '../dom-helpers.js';

export function chooseAnswer({ options, answer }, onSolved) {
  let mistakes = 0;
  const isLetters = options.every((option) => option.length === 1);
  const buttons = (isLetters ? options : shuffle(options)).map((option) => h('button', {
    class: 'unit-option', onclick: (event) => choose(event.currentTarget, option),
  }, option));

  function choose(button, option) {
    if (option === answer) {
      buttons.forEach((other) => { other.disabled = true; });
      button.classList.add('is-right');
      onSolved(mistakes);
      return;
    }
    mistakes += 1;
    button.disabled = true;
    button.classList.add('is-wrong');
    shakeElement(button);
  }

  return h('div', { class: 'unit-options' }, buttons);
}
