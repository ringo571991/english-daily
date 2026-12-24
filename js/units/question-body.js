// The sentence and answer area of one question. When solved, the sentence is filled in and read out
// (`sound` replaces it when the voice would read it wrongly).
import { h, frameWithBlanks } from '../dom-helpers.js';
import { playCorrect } from '../sound-effects.js';
import { readAloud } from '../speak-word.js';
import { chooseAnswer } from './choose-answer.js';
import { spellAnswer } from './spell-answer.js';

export function fullAnswer({ ask, answer }) {
  return ask.includes('___') ? ask.replace('___', answer) : answer;
}

// onSolved receives the number of mistakes; it runs before the sound.
export function questionBody(question, onSolved) {
  const sentence = h('p', { class: 'unit-ask' }, frameWithBlanks(question.ask));

  const solved = (mistakes) => {
    if (question.ask.includes('___')) {
      const [before, after] = question.ask.split('___');
      sentence.replaceChildren(before, h('strong', { class: 'unit-filled' }, question.answer), after);
    }
    onSolved(mistakes);
    playCorrect();
    readAloud(question.sound || fullAnswer(question).replace(/[–→]/g, ', '));
  };

  return [sentence, question.spell ? spellAnswer(question.answer, solved) : chooseAnswer(question, solved)];
}
