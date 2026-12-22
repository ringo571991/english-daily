// Movers · Talk: the child tells the whole part alone, with sentence starters and an
// optional recording (same timer and recorder as the My Turn step of a daily lesson).
import { h, doneBanner } from '../dom-helpers.js';
import { renderMyTurn } from '../steps/my-turn-step.js';
import { completePrivateLesson } from '../progress-storage.js';
import { moversPictures } from './movers-pictures.js';

const HEADINGS = {
  differences: 'What is different?',
  story: 'Tell me the story!',
  describe: 'Tell me about this picture!',
};

export function renderMoversTell(stage, part, { week, part: partNumber }) {
  const talk = h('div', { class: 'movers-talk' });
  const model = part.model.length ? part.model : part.cards.map((card) => card.answer);
  const finish = h('div', { class: 'button-row' },
    h('button', { class: 'btn btn-good', onclick: complete }, '⭐ Bé nói xong'));

  function complete() {
    myTurn.stop();
    const { streakSticker } = completePrivateLesson('movers', `${week}-${partNumber}`);
    finish.replaceChildren(doneBanner(streakSticker ? 'Great talking! 7 days in a row: 🏆 sticker!' : 'Great talking!'),
      h('a', { class: 'btn', href: '#/movers' }, '← Các tuần'));
  }

  stage.replaceChildren(h('div', { class: 'movers-split' },
    moversPictures(part),
    h('div', { class: 'movers-panel' },
      talk,
      h('details', { class: 'movers-model' },
        h('summary', {}, '👀 Bài mẫu cho bố mẹ'),
        model.map((paragraph) => h('p', {}, paragraph))),
      finish)));

  const myTurn = renderMyTurn(talk, {
    number: `movers-${week}-${partNumber}`,
    heading: HEADINGS[part.kind],
    myTurn: part.tell,
  });
  return myTurn;
}
