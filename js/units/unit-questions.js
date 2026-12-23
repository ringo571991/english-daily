// Runs a list of questions one by one. Two kinds: choose the right words, or spell the word
// with letter tiles (`spell`). The child keeps trying until it is right; only questions done
// without mistakes count towards the score.
import { h, shuffle } from '../dom-helpers.js';
import { stopSpeaking } from '../speak-word.js';
import { questionBody } from './question-body.js';

// onSolved runs at each right answer, before its sound. onDone receives { right, total, missed: [question, ...] }.
export function renderQuestions(container, { questions, pictures = {}, mixed = false, onSolved, onDone }) {
  const list = mixed ? shuffle(questions) : questions;
  const missed = [];
  let position = 0;

  function draw() {
    const question = list[position];
    const isLast = position === list.length - 1;
    const next = h('div', { class: 'button-row unit-next' });

    const solved = (mistakes) => {
      if (mistakes) missed.push(question);
      onSolved?.();
      next.replaceChildren(h('button', { class: 'btn btn-good', onclick: () => { position += 1; advance(); } },
        isLast ? '✓ Finish' : 'Next →'));
      next.scrollIntoView({ block: 'nearest' });
    };

    container.replaceChildren(h('div', { class: 'movers-card unit-question' },
      h('p', { class: 'step-counter' }, `${position + 1} / ${list.length}`),
      question.picture ? h('img', { class: 'unit-picture', src: pictures[question.picture], alt: '', draggable: 'false' }) : null,
      questionBody(question, solved),
      next));
  }

  function advance() {
    stopSpeaking();
    if (position < list.length) draw();
    else onDone({ right: list.length - missed.length, total: list.length, missed });
  }

  advance();
  return stopSpeaking;
}
