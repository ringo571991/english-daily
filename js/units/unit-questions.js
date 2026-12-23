// Runs a list of questions one by one. Two kinds: choose the right words, or spell the word
// with letter tiles (`spell`). The child keeps trying until it is right; only questions done
// without mistakes count towards the score.
import { h, frameWithBlanks, shuffle } from '../dom-helpers.js';
import { playCorrect } from '../sound-effects.js';
import { readAloud, stopSpeaking } from '../speak-word.js';
import { chooseAnswer } from './choose-answer.js';
import { spellAnswer } from './spell-answer.js';

export function fullAnswer({ ask, answer }) {
  return ask.includes('___') ? ask.replace('___', answer) : answer;
}

// onSolved runs at each right answer, before its sound. onDone receives { right, total, missed: [question, ...] }.
export function renderQuestions(container, { questions, pictures = {}, mixed = false, onSolved, onDone }) {
  const list = mixed ? shuffle(questions) : questions;
  const missed = [];
  let position = 0;

  function draw() {
    const question = list[position];
    const isLast = position === list.length - 1;
    const sentence = h('p', { class: 'unit-ask' }, frameWithBlanks(question.ask));
    const next = h('div', { class: 'button-row unit-next' });

    const solved = (mistakes) => {
      if (mistakes) missed.push(question);
      const text = fullAnswer(question);
      if (question.ask.includes('___')) {
        const [before, after] = question.ask.split('___');
        sentence.replaceChildren(before, h('strong', { class: 'unit-filled' }, question.answer), after);
      }
      onSolved?.();
      playCorrect();
      readAloud(text.replaceAll('–', ''));
      next.replaceChildren(h('button', { class: 'btn btn-good', onclick: () => { position += 1; advance(); } },
        isLast ? '✓ Finish' : 'Next →'));
      next.scrollIntoView({ block: 'nearest' });
    };

    container.replaceChildren(h('div', { class: 'movers-card unit-question' },
      h('p', { class: 'step-counter' }, `${position + 1} / ${list.length}`),
      question.picture ? h('img', { class: 'unit-picture', src: pictures[question.picture], alt: '', draggable: 'false' }) : null,
      sentence,
      question.spell ? spellAnswer(question.answer, solved) : chooseAnswer(question, solved),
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
