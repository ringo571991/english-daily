// Step 1 · Look & Say: picture cards. The parent confirms each word; missed words go
// to the back of the queue and are counted for the Parent Corner.
import { h, doneBanner } from '../dom-helpers.js';
import { recordMissedWord } from '../progress-storage.js';
import { speakButton } from '../speak-word.js';

export function renderLookAndSay(container, topic) {
  const total = topic.words.length;
  let queue = [];
  let done = 0;
  let flipped = false;

  function reset() {
    queue = topic.words.map((_, index) => index);
    done = 0;
    flipped = false;
    draw();
  }

  function draw() {
    if (!queue.length) {
      container.replaceChildren(doneBanner('Great! You know all the words!', reset, '🔁 Học lại'));
      return;
    }
    const word = topic.words[queue[0]];
    const card = h('button', {
      class: `word-card ${flipped ? 'is-flipped' : ''}`,
      onclick: () => { flipped = !flipped; draw(); },
    },
    h('span', { class: 'card-emoji' }, word.emoji),
    flipped
      ? h('span', { class: 'card-word' }, word.text)
      : h('span', { class: 'card-hint' }, '👆 Tap to see the word'));

    container.replaceChildren(
      h('div', { class: 'step-progress' },
        h('span', {}, `${done} / ${total}`),
        h('div', { class: 'progress-bar' }, h('span', { style: { width: `${(done / total) * 100}%` } }))),
      h('div', { class: 'card-wrap' }, card, speakButton(word.text)),
      h('div', { class: 'button-row' },
        h('button', { class: 'btn btn-soft btn-big', onclick: later }, '↻ Lần sau'),
        h('button', { class: 'btn btn-good btn-big', onclick: correct }, '✓ Đúng rồi')));
  }

  function correct() {
    queue.shift();
    done += 1;
    flipped = false;
    draw();
  }

  function later() {
    recordMissedWord(topic.number, topic.words[queue[0]].text);
    queue.push(queue.shift());
    flipped = false;
    draw();
  }

  reset();
}
