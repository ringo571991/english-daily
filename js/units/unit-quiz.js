// Unit step · Quiz: the unit test of the book, marked at once. Stars depend on how many
// questions were right the first time; missed questions can be practised again.
import { h, doneBanner } from '../dom-helpers.js';
import { completeUnit } from '../progress-storage.js';
import { fullAnswer } from './question-body.js';
import { renderQuestions } from './unit-questions.js';

const THREE_STARS = 0.9;
const TWO_STARS = 0.6;

function starsFor(right, total) {
  if (right / total >= THREE_STARS) return 3;
  return right / total >= TWO_STARS ? 2 : 1;
}

export function renderUnitQuiz(stage, unit, { done }) {
  let cleanup = null;

  function run(questions, onDone) {
    cleanup = renderQuestions(stage, { questions, pictures: unit.pictures, mixed: true, onDone });
  }

  function finish({ right, total, missed }) {
    done();
    const stars = starsFor(right, total);
    const { newSticker, streakSticker, saved } = completeUnit(unit.unit, stars, `${right}/${total}`, unit.icon);
    // replaceChildren would print null, so the parts that do not apply are filtered out.
    stage.replaceChildren(...[
      doneBanner(`${'⭐'.repeat(stars)} ${right} / ${total}`, () => run(unit.quiz, finish)),
      newSticker ? h('p', { class: 'streak-note' }, `Bé có hình dán mới: ${unit.icon}`) : null,
      streakSticker ? h('p', { class: 'streak-note' }, '🏆 7 ngày học liên tiếp! Thêm một hình dán đặc biệt.') : null,
      saved ? null : h('p', { class: 'streak-note' }, '⚠️ iPad không lưu được tiến độ (có thể đang mở ở chế độ duyệt riêng tư).'),
      reviewList(missed),
      h('div', { class: 'button-row' },
        newSticker ? h('a', { class: 'btn', href: '#/stickers' }, '📒 Dán vào sổ') : null,
        h('a', { class: 'btn btn-soft', href: '#/units' }, '← Các bài')),
    ].filter(Boolean));
  }

  function reviewList(missed) {
    if (!missed.length) return null;
    return h('section', { class: 'parent-card unit-review' },
      h('h2', {}, '🔎 Câu cần ôn lại'),
      h('ul', {}, missed.map((question) => h('li', {},
        question.ask.includes('___') ? fullAnswer(question) : [question.ask, ' → ', h('strong', {}, question.answer)]))),
      h('button', {
        class: 'btn btn-good',
        onclick: () => run(missed, ({ missed: still }) => stage.replaceChildren(
          doneBanner(still.length ? 'Good try! Keep going!' : 'Now you know them all!', () => run(unit.quiz, finish)),
          reviewList(still) || '',
          h('a', { class: 'btn btn-soft', href: '#/units' }, '← Các bài'))),
      }, '✏️ Làm lại các câu này'));
  }

  run(unit.quiz, finish);
  return () => cleanup?.();
}
