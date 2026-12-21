// Game · Put in Order: tap the pictures in the right sequence (morning routine, washing hands…).
import { h, shuffle, shakeElement, doneBanner } from '../dom-helpers.js';

export function renderPutInOrder(container, topic) {
  function start() {
    const steps = topic.order;
    let next = 0;
    const slots = steps.map((_, i) => h('div', { class: 'order-slot' }, h('span', { class: 'slot-number' }, i + 1)));
    const tiles = shuffle(steps.map((step, index) => ({ ...step, index }))).map((step) => {
      const tile = h('button', { class: 'order-tile', onclick: () => pick(step, tile) },
        h('span', { class: 'tile-emoji' }, step.emoji),
        h('span', { class: 'tile-text' }, step.text));
      return tile;
    });

    const tilesRow = h('div', { class: 'order-tiles' }, tiles);
    container.replaceChildren(
      h('p', { class: 'game-hint' }, 'What comes first? Tap the pictures in order.'),
      h('div', { class: 'order-slots' }, slots),
      tilesRow);

    function pick(step, tile) {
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
        container.append(doneBanner('Well done! Now say it: "First, I… Then, I…"', start, '🔁 Chơi lại'));
      }
    }
  }

  start();
}
