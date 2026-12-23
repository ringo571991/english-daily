// Unit step · Grammar: a lesson when the unit has one, example cards with the important part in colour, then practice.
import { h, doneBanner } from '../dom-helpers.js';
import { speakButton, stopSpeaking } from '../speak-word.js';
import { renderQuestions } from './unit-questions.js';
import { highlighted, plainText } from './highlighted-text.js';
import { renderGrammarLesson } from './grammar-lesson.js';
import { LESSONS } from './lessons/lessons-by-unit.js';

export function renderUnitGrammar(stage, unit, { done, next }) {
  const { title, cards, practice } = unit.grammar;
  const lesson = LESSONS[unit.unit];

  function showLesson() {
    renderGrammarLesson(stage, { ...lesson, pictures: unit.pictures, onDone: showCards });
  }

  function showCards() {
    stopSpeaking();
    stage.replaceChildren(
      h('h2', { class: 'step-heading' }, title),
      h('div', { class: 'grammar-cards' }, cards.map((card) => h('section', { class: 'grammar-card' },
        h('img', { class: 'unit-picture', src: unit.pictures[card.picture], alt: '', draggable: 'false' }),
        card.lines.map((line) => h('p', {},
          speakButton(plainText(line), { className: 'grammar-speak' }),
          h('span', {}, highlighted(line))))))),
      h('div', { class: 'button-row' },
        lesson ? h('button', { class: 'btn btn-soft', onclick: showLesson }, '📘 Bài giảng') : null,
        h('button', { class: 'btn btn-good btn-big', onclick: showPractice }, '✏️ Practise →')));
    window.scrollTo(0, 0);
  }

  function showPractice() {
    renderQuestions(stage, { questions: practice, pictures: unit.pictures, onDone: finish });
    window.scrollTo(0, 0);
  }

  function finish({ right, total }) {
    done();
    stage.replaceChildren(doneBanner(`Well done! ${right} / ${total}`, showCards, '🔁 Xem lại'),
      h('button', { class: 'btn', onclick: next }, 'Next →'));
  }

  if (lesson) showLesson();
  else showCards();
  return stopSpeaking;
}
