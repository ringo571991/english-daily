// Unit step · Talk: the parent asks, the child answers in whole sentences.
// Hints come in steps: question only, then a sentence frame, then a sample answer.
import { h, doneBanner, frameWithBlanks } from '../dom-helpers.js';
import { speakButton, stopSpeaking } from '../speak-word.js';

export function renderUnitTalk(stage, unit, { done, next }) {
  let position = 0;
  let hintLevel = 0;

  function go(step) {
    position += step;
    hintLevel = 0;
    draw();
  }

  function draw() {
    stopSpeaking();
    if (position === unit.talk.length) {
      done();
      stage.replaceChildren(doneBanner('Great talking!', () => go(-position), '🔁 Nói lại'),
        h('button', { class: 'btn', onclick: next }, 'Next →'));
      return;
    }
    const card = unit.talk[position];
    stage.replaceChildren(
      h('div', { class: 'movers-card unit-question' },
        h('p', { class: 'step-counter' }, `${position + 1} / ${unit.talk.length}`),
        card.picture ? h('img', { class: 'unit-picture', src: unit.pictures[card.picture], alt: '', draggable: 'false' }) : null,
        h('p', { class: 'unit-ask' }, card.ask),
        speakButton(card.ask, { className: 'btn btn-soft btn-small', label: '🔊 Nghe câu hỏi' }),
        hintLevel === 1 ? h('p', { class: 'talk-frame' }, frameWithBlanks(card.frame)) : null,
        hintLevel === 2 ? h('p', { class: 'talk-sentence' }, card.answer) : null,
        hintLevel < 2
          ? h('button', { class: 'btn btn-soft btn-small', onclick: () => { hintLevel += 1; draw(); } },
            hintLevel ? '👀 Xem câu mẫu' : '💡 Gợi ý')
          : null),
      h('div', { class: 'button-row' },
        h('button', { class: 'btn btn-soft', disabled: position === 0, onclick: () => go(-1) }, '← Back'),
        h('button', { class: 'btn btn-good', onclick: () => go(1) }, '✓ Bé nói xong')));
  }

  draw();
  return stopSpeaking;
}
