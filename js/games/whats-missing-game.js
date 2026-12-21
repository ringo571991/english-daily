// Game · What's Missing?: remember 6 pictures, close eyes, one disappears, name it.
import { h, shuffle } from '../dom-helpers.js';

const SHOW_COUNT = 6;
const EYES_CLOSED_MS = 1800;

export function renderWhatsMissing(container, topic) {
  let timer = null;

  function start() {
    clearTimeout(timer);
    const items = shuffle(topic.words).slice(0, SHOW_COUNT);
    const missingIndex = Math.floor(Math.random() * items.length);
    const grid = h('div', { class: 'missing-grid' });
    const hint = h('p', { class: 'game-hint' }, 'Look and remember!');
    const actionBtn = h('button', { class: 'btn btn-big' }, '🙈 Close your eyes!');
    actionBtn.onclick = hide;

    const cell = (word, extraClass = '') => h('div', { class: `missing-cell ${extraClass}` },
      h('span', { class: 'cell-emoji' }, word.emoji),
      h('span', { class: 'cell-text' }, word.text));
    const drawGrid = (cells) => grid.replaceChildren(...cells);

    container.replaceChildren(hint, grid, h('div', { class: 'button-row' }, actionBtn));
    drawGrid(items.map((word) => cell(word)));

    function hide() {
      actionBtn.disabled = true;
      hint.textContent = '🙈 Eyes closed…';
      drawGrid(items.map(() => h('div', { class: 'missing-cell is-hidden' }, '🙈')));
      timer = setTimeout(showGuess, EYES_CLOSED_MS);
    }

    function showGuess() {
      hint.textContent = "Open your eyes! What's missing?";
      drawGrid(items.map((word, i) => (i === missingIndex
        ? h('div', { class: 'missing-cell is-question' }, '❓')
        : cell(word))));
      actionBtn.disabled = false;
      actionBtn.textContent = '👀 Show me';
      actionBtn.onclick = reveal;
    }

    function reveal() {
      drawGrid(items.map((word, i) => cell(word, i === missingIndex ? 'is-answer' : '')));
      hint.textContent = `It's "${items[missingIndex].text}"!`;
      actionBtn.textContent = '🔁 Play again';
      actionBtn.onclick = start;
    }
  }

  start();
  return () => clearTimeout(timer);
}
