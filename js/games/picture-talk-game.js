// Game · Picture Talk: a random picture appears, the child says a whole sentence about it.
// Pictures come from the topic's Make a Sentence options, so every card has a model sentence
// the parent can reveal. The parent confirms; cards the child could not say come back later.
import { h, shuffle, doneBanner } from '../dom-helpers.js';
import { fullSentence } from '../sentence-text.js';

const CARDS_PER_ROUND = 8;

export function renderPictureTalk(container, topic) {
  const allCards = topic.sentences.flatMap((sentence) => sentence.options.map((option) => ({
    emoji: option.emoji,
    hint: option.hint,
    sentence: fullSentence(sentence, option),
  })));

  let queue = [];
  let said = 0;
  let total = 0;
  let revealed = false;

  function start() {
    queue = shuffle(allCards).slice(0, CARDS_PER_ROUND);
    total = queue.length;
    said = 0;
    revealed = false;
    draw();
  }

  function draw() {
    if (!queue.length) {
      container.replaceChildren(doneBanner(`You said ${said} sentences! ${'⭐'.repeat(Math.min(said, 5))}`, start, '🔁 Chơi lại'));
      return;
    }
    const card = queue[0];
    container.replaceChildren(
      h('p', { class: 'game-hint' }, `${said} / ${total}  ·  Look and say a sentence!`),
      h('div', { class: 'talk-card' },
        h('span', { class: 'talk-emoji' }, card.emoji),
        card.hint ? h('span', { class: 'talk-hint' }, card.hint) : null,
        revealed
          ? h('p', { class: 'talk-sentence' }, card.sentence)
          : h('button', { class: 'btn btn-soft btn-small', onclick: () => { revealed = true; draw(); } }, '👀 Xem câu mẫu')),
      h('div', { class: 'button-row' },
        h('button', { class: 'btn btn-soft btn-big', onclick: later }, '↻ Lần sau'),
        h('button', { class: 'btn btn-good btn-big', onclick: correct }, '✓ Bé nói được')));
  }

  function correct() {
    queue.shift();
    said += 1;
    revealed = false;
    draw();
  }

  function later() {
    queue.push(queue.shift());
    revealed = false;
    draw();
  }

  start();
}
