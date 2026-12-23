// Game · Picture Talk: a random picture appears, the child says a whole sentence about it.
// Pictures come from the topic's Make a Sentence options. Hints come in steps: the picture's
// word is always shown, then the sentence frame with a blank, then the full model sentence.
// The parent confirms; cards the child could not say come back later.
import { h, shuffle, doneBanner, frameWithBlanks } from '../dom-helpers.js';
import { playCorrect } from '../sound-effects.js';
import { fullSentence, spaceBeforeAfter } from '../sentence-text.js';

const CARDS_PER_ROUND = 8;

export function renderPictureTalk(container, topic) {
  const allCards = topic.sentences.flatMap((sentence) => sentence.options.map((option) => ({
    emoji: option.emoji,
    hint: option.hint,
    word: option.text,
    frame: `${sentence.before} ___${spaceBeforeAfter(sentence.after)}${sentence.after || ''}`,
    sentence: fullSentence(sentence, option),
  })));

  let queue = [];
  let said = 0;
  let total = 0;
  let hintLevel = 0; // 0: picture + word · 1: + sentence frame · 2: full sentence

  function start() {
    queue = shuffle(allCards).slice(0, CARDS_PER_ROUND);
    total = queue.length;
    said = 0;
    hintLevel = 0;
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
        h('span', { class: 'talk-word' }, card.word),
        hintLevel === 1 ? h('p', { class: 'talk-frame' }, frameWithBlanks(card.frame)) : null,
        hintLevel === 2 ? h('p', { class: 'talk-sentence' }, card.sentence) : null,
        hintLevel < 2
          ? h('button', { class: 'btn btn-soft btn-small', onclick: () => { hintLevel += 1; draw(); } },
            hintLevel === 0 ? '💡 Gợi ý đầu câu' : '👀 Xem cả câu')
          : null),
      h('div', { class: 'button-row' },
        h('button', { class: 'btn btn-soft btn-big', onclick: later }, '↻ Lần sau'),
        h('button', { class: 'btn btn-good btn-big', onclick: correct }, '✓ Bé nói được')));
  }

  function correct() {
    queue.shift();
    said += 1;
    if (queue.length) playCorrect(); // the last card gets the fanfare instead
    hintLevel = 0;
    draw();
  }

  function later() {
    queue.push(queue.shift());
    hintLevel = 0;
    draw();
  }

  start();
}
