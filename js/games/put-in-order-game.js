// Game · Put in Order: tap the pictures of a procedure in the right sequence
// (getting dressed, washing hands, packing a school bag…). Long procedures get smaller tiles.
import { h, shuffle, shakeElement, doneBanner } from '../dom-helpers.js';
import { playCorrect } from '../sound-effects.js';
import { readAloud, stopSpeaking } from '../speak-word.js';

const LONG_PROCEDURE = 6;

// `procedure` is one entry of a topic's `orders`: { title, steps: [{ emoji, text }] }.
export function renderPutInOrder(container, procedure) {
  function start() {
    const { steps } = procedure;
    const sizeClass = steps.length > LONG_PROCEDURE ? 'is-long' : '';
    let next = 0;
    const slots = steps.map((_, i) => h('div', { class: 'order-slot' }, h('span', { class: 'slot-number' }, i + 1)));
    const tiles = shuffle(steps.map((step, index) => ({ ...step, index }))).map((step) => {
      const tile = h('button', { class: 'order-tile', onclick: () => pick(step, tile) },
        h('span', { class: 'tile-emoji' }, step.emoji),
        h('span', { class: 'tile-text' }, step.text));
      return tile;
    });

    const tilesRow = h('div', { class: `order-tiles ${sizeClass}` }, tiles);
    container.replaceChildren(
      h('p', { class: 'game-hint' }, 'What comes first? Tap the pictures in order.'),
      h('div', { class: `order-slots ${sizeClass}` }, slots),
      tilesRow);

    function pick(step, tile) {
      readAloud(step.text); // right or wrong, so the child hears every step they tap
      if (step.index !== next) {
        shakeElement(tile);
        return;
      }
      slots[next].replaceChildren(
        h('span', { class: 'tile-emoji' }, step.emoji),
        h('span', { class: 'tile-text' }, step.text));
      slots[next].classList.add('is-filled');
      tile.disabled = true;
      tile.classList.add('is-used');
      next += 1;
      if (next === steps.length) {
        tilesRow.remove();
        container.append(doneBanner('Well done! Now tell every step: "First… Then… Next… After that… Finally…"', start, '🔁 Chơi lại'));
      } else {
        playCorrect();
      }
    }
  }

  start();
  return stopSpeaking;
}
