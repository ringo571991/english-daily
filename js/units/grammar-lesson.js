// A short illustrated lesson before the grammar cards: one idea per slide, each with a quick
// question, then a small game. Content lives in js/units/lessons/.
import { h, doneBanner } from '../dom-helpers.js';
import { speakButton, stopSpeaking } from '../speak-word.js';
import { highlighted, plainText } from './highlighted-text.js';
import { questionBody } from './question-body.js';
import { renderQuestions } from './unit-questions.js';

// onGameDone runs when the game is finished; onDone when the child leaves the lesson.
export function renderGrammarLesson(stage, {
  slides, game, pictures, onDone, onGameDone, doneLabel = '👀 Xem câu mẫu →', skipLabel = 'Bỏ qua bài giảng',
}) {
  let position = 0;

  function go(step) {
    stopSpeaking();
    position += step;
    if (position === slides.length) playGame();
    else draw();
    window.scrollTo(0, 0);
  }

  function playGame() {
    renderQuestions(stage, {
      questions: game,
      pictures,
      onDone: ({ right, total }) => {
        onGameDone?.();
        stage.replaceChildren(
          doneBanner(`Giỏi quá! ${right} / ${total}`, () => { position = 0; draw(); }, '🔁 Học lại từ đầu'),
          h('button', { class: 'btn btn-good', onclick: onDone }, doneLabel));
      },
    });
  }

  function draw() {
    const slide = slides[position];
    stage.replaceChildren(
      slideCard(slide, pictures, `📘 ${position + 1} / ${slides.length}`),
      slide.check ? h('div', { class: 'movers-card lesson-check' },
        h('p', { class: 'game-hint' }, '✏️ Thử ngay!'), questionBody(slide.check, () => {})) : '',
      h('div', { class: 'button-row' },
        h('button', { class: 'btn btn-soft', disabled: position === 0, onclick: () => go(-1) }, '← Back'),
        h('button', { class: 'btn btn-good', onclick: () => go(1) }, position === slides.length - 1 ? '🎲 Chơi nào →' : 'Next →')),
      h('button', { class: 'btn btn-soft btn-small', onclick: onDone }, skipLabel));
  }

  draw();
}

// One slide. The grammar bank also shows the last slide of a lesson alone, as a summary.
export function slideCard(slide, pictures, counter) {
  return h('div', { class: 'movers-card lesson-slide' },
    counter ? h('p', { class: 'step-counter' }, counter) : null,
    h('h2', { class: 'step-heading' }, slide.title),
    slide.picture ? h('img', { class: 'unit-picture', src: pictures[slide.picture], alt: '', draggable: 'false' }) : null,
    slide.say.map((line) => h('p', { class: 'lesson-say' }, highlighted(line))),
    slide.table ? ruleTable(slide.table) : null,
    slide.scale ? frequencyScale(slide.scale) : null,
    slide.formula ? formula(slide) : null,
    slide.pairs ? h('div', { class: 'lesson-pairs' }, slide.pairs.map(([mark, line, why]) => h('p', {},
      h('span', {}, mark), h('b', {}, highlighted(line)), h('span', {}, highlighted(why))))) : null,
    slide.spelling ? h('div', { class: 'lesson-spelling' }, slide.spelling.map(spellingRow)) : null,
    slide.exceptions ? h('div', { class: 'lesson-table' }, slide.exceptions.map(exceptionRow)) : null,
    slide.note ? h('p', { class: 'lesson-note' }, '💡 ', highlighted(slide.note)) : null);
}

function ruleTable(rows) {
  return h('div', { class: 'lesson-table' }, rows.map(([left, key, example]) => h('div', { class: 'lesson-rule' },
    h('span', {}, highlighted(left)),
    h('strong', { class: 'lesson-key' }, key),
    h('span', { class: 'lesson-example' },
      speakButton(plainText(example).replace('→', ', '), { className: 'grammar-speak' }), h('span', {}, highlighted(example))))));
}

// A word that looks as if it follows the rule but does not, with the reason. The English voice skips Vietnamese parts.
const VIETNAMESE = /[à-ỹăđơư]/i;
function exceptionRow([word, result, why]) {
  const spoken = [word, plainText(result)].filter((part) => !VIETNAMESE.test(part)).join(', ');
  return h('div', { class: 'lesson-rule lesson-exception' },
    spoken ? speakButton(spoken, { className: 'grammar-speak' }) : h('span', {}),
    h('span', {}, `${word} → `, h('b', {}, highlighted(result))),
    h('span', { class: 'lesson-why' }, highlighted(why)));
}

// always ■■■■■■■, sometimes ■■□□□□□: how many days of a week, roughly.
function frequencyScale(rows) {
  return h('div', { class: 'lesson-table' }, rows.map(([word, days, meaning]) => h('div', { class: 'lesson-rule' },
    h('span', { class: 'lesson-example' }, speakButton(word, { className: 'grammar-speak' }), h('b', {}, word)),
    h('span', { class: 'lesson-week', 'aria-hidden': 'true' },
      Array.from({ length: 7 }, (_, day) => h('i', { class: day < days ? 'is-on' : '' }))),
    h('span', {}, meaning))));
}

function formula({ formula: words, formulaLabels }) {
  return h('div', { class: 'lesson-formula' }, words.map((word, i) => [
    i ? h('span', { class: 'lesson-plus' }, '+') : null,
    h('div', { class: 'lesson-block' }, h('b', {}, word), h('small', {}, formulaLabels[i])),
  ]));
}

// ['hop', 'hop', 'p', 'ing'] → hop → hop p ing, with the new letters in colour.
function spellingRow([word, stem, ...added]) {
  const result = [stem, ...added].join('');
  const dropped = word.slice(stem.length);
  return h('p', {},
    speakButton(`${word}, ${result}`, { className: 'grammar-speak' }),
    h('span', {}, stem, dropped ? h('s', {}, dropped) : null),
    h('span', {}, '→'),
    h('b', {}, stem, added.map((letters, i) => h('strong', { class: i === added.length - 1 ? 'grammar-mark' : 'lesson-doubled' }, letters))));
}
