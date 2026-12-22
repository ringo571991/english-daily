// Movers · Questions: the parent asks, the child looks at the picture and answers.
// Hints come in steps: question only, then a sentence frame, then a sample answer.
import { h, frameWithBlanks } from '../dom-helpers.js';
import { moversPictures } from './movers-pictures.js';

export function renderMoversQuestions(stage, part, onFinish) {
  let position = 0;
  let hintLevel = 0; // 0: question · 1: + sentence frame · 2: sample answer

  function go(step) {
    position += step;
    hintLevel = 0;
    draw();
  }

  function draw() {
    const card = part.cards[position];
    const isLast = position === part.cards.length - 1;
    stage.replaceChildren(h('div', { class: 'movers-split' },
      moversPictures(part, card.panel),
      h('div', { class: 'movers-panel' },
        h('p', { class: 'step-counter' }, `${position + 1} / ${part.cards.length}`),
        h('div', { class: 'movers-card' },
          h('span', { class: 'movers-icon' }, card.icon),
          h('p', { class: 'movers-ask' }, card.ask),
          hintLevel === 1 ? h('p', { class: 'talk-frame' }, frameWithBlanks(card.frame)) : null,
          hintLevel === 2 ? h('p', { class: 'talk-sentence' }, card.answer) : null,
          hintLevel < 2
            ? h('button', { class: 'btn btn-soft btn-small', onclick: () => { hintLevel += 1; draw(); } },
              hintLevel === 0 ? '💡 Gợi ý' : '👀 Xem câu mẫu')
            : null),
        h('div', { class: 'button-row' },
          h('button', { class: 'btn btn-soft', disabled: position === 0, onclick: () => go(-1) }, '← Back'),
          h('button', { class: 'btn btn-good', onclick: () => (isLast ? onFinish() : go(1)) },
            isLast ? '🎤 Talk →' : 'Next →')))));
  }

  draw();
}
