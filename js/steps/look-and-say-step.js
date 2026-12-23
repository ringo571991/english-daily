// Step 1 · Look & Say: picture cards. The parent confirms each word; missed words go
// to the back of the queue and are counted for the Parent Corner.
import { h, doneBanner } from '../dom-helpers.js';
import { recordMissedWord } from '../progress-storage.js';
import { playCorrect } from '../sound-effects.js';
import { readAloud, readsAloud, speakButton, stopSpeaking } from '../speak-word.js';
import { phoneticOf } from '../word-phonetics.js';
import { wordPicture } from '../components/word-picture.js';

// Movers units pass onAllDone, and `room` so missed words are kept apart from the daily topics.
export function renderLookAndSay(container, topic, { room, onAllDone } = {}) {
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
      onAllDone?.();
      return;
    }
    const word = topic.words[queue[0]];
    const phonetic = word.phonetic || phoneticOf(word.text);
    const card = h('button', {
      class: `word-card ${flipped ? 'is-flipped' : ''}`,
      onclick: flip,
    },
    h('span', { class: 'card-emoji' }, wordPicture(word)),
    flipped
      ? [h('span', { class: 'card-word' }, word.text),
        phonetic ? h('span', { class: 'card-phonetic' }, phonetic) : null]
      : h('span', { class: 'card-hint' }, '👆 Tap to see the word'));

    container.replaceChildren(
      h('div', { class: 'step-progress' },
        h('span', {}, `${done} / ${total}`),
        h('div', { class: 'progress-bar' }, h('span', { style: { width: `${(done / total) * 100}%` } }))),
      h('div', { class: 'card-wrap' }, card, flipped && readsAloud() ? speakButton(word.text) : null),
      h('div', { class: 'button-row' },
        h('button', { class: 'btn btn-soft btn-big', onclick: later }, '↻ Lần sau'),
        h('button', { class: 'btn btn-good btn-big', onclick: correct }, '✓ Đúng rồi')));
  }

  // The word is read out as it appears, not before: the child tries to say it first.
  function flip() {
    flipped = !flipped;
    if (flipped) readAloud(topic.words[queue[0]].text);
    draw();
  }

  function correct() {
    queue.shift();
    done += 1;
    flipped = false;
    if (queue.length) playCorrect(); // the last word gets the fanfare instead
    draw();
  }

  function later() {
    recordMissedWord(topic.number, topic.words[queue[0]].text, room);
    queue.push(queue.shift());
    flipped = false;
    draw();
  }

  reset();
  return stopSpeaking;
}
