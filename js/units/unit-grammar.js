// Unit step · Grammar: example cards with the important part in colour, then practice.
import { h, doneBanner } from '../dom-helpers.js';
import { speakButton, stopSpeaking } from '../speak-word.js';
import { renderQuestions } from './unit-questions.js';

// 'He **is** running' → the starred part in colour.
function highlighted(line) {
  return line.split('**').map((part, i) => (i % 2 ? h('strong', { class: 'grammar-mark' }, part) : part));
}

export function renderUnitGrammar(stage, unit, { done, next }) {
  const { title, cards, practice } = unit.grammar;

  function showCards() {
    stopSpeaking();
    stage.replaceChildren(
      h('h2', { class: 'step-heading' }, title),
      h('div', { class: 'grammar-cards' }, cards.map((card) => h('section', { class: 'grammar-card' },
        h('img', { class: 'unit-picture', src: unit.pictures[card.picture], alt: '', draggable: 'false' }),
        card.lines.map((line) => h('p', {},
          speakButton(line.replaceAll('**', ''), { className: 'grammar-speak' }),
          h('span', {}, highlighted(line))))))),
      h('button', { class: 'btn btn-good btn-big', onclick: showPractice }, '✏️ Practise →'));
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

  showCards();
  return stopSpeaking;
}
