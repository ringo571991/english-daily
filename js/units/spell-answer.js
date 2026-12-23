// Spelling with letter tiles: tap the letters in order. One slip is forgiven, because a
// finger can simply land on the wrong tile.
import { h, shuffle, shakeElement } from '../dom-helpers.js';

const FORGIVEN_SLIPS = 1;

export function spellAnswer(answer, onSolved) {
  const letters = [...answer];
  let filled = 0;
  let slips = 0;
  const slots = letters.map(() => h('span', { class: 'spell-slot' }));

  function shuffledLetters() {
    const mixed = shuffle(letters);
    // Never show the finished word (a word of equal letters does not exist here).
    return mixed.join('') === answer ? [...mixed.slice(1), mixed[0]] : mixed;
  }

  const tiles = shuffledLetters().map((letter) => h('button', {
    class: 'spell-tile', onclick: (event) => tap(event.currentTarget, letter),
  }, letter));

  function tap(tile, letter) {
    if (letter !== letters[filled]) {
      slips += 1;
      shakeElement(tile);
      return;
    }
    slots[filled].textContent = letter;
    slots[filled].classList.add('is-filled');
    tile.disabled = true;
    filled += 1;
    if (filled === letters.length) onSolved(Math.max(0, slips - FORGIVEN_SLIPS));
  }

  return h('div', { class: 'spell' },
    h('div', { class: 'spell-row' }, slots),
    h('div', { class: 'spell-row' }, tiles));
}
