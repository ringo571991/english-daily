// Step 2 · Make a Sentence: a model sentence with a picture in the blank.
// Swapping the picture makes the child build a new sentence from the same pattern.
import { h } from '../dom-helpers.js';

const STARTS_WITH_PUNCTUATION = /^[.,!?]/;

export function renderMakeASentence(container, topic) {
  let sentenceIndex = 0;
  let optionIndex = 0;
  let revealed = false;

  function draw() {
    const sentence = topic.sentences[sentenceIndex];
    const option = sentence.options[optionIndex];
    const chip = h('button', {
      class: `blank-chip ${revealed ? 'is-revealed' : ''}`,
      onclick: () => { revealed = !revealed; draw(); },
    },
    h('span', { class: 'blank-emoji' }, option.emoji),
    !revealed && option.hint ? h('span', { class: 'blank-hint' }, option.hint) : null,
    revealed ? h('span', { class: 'blank-text' }, option.text) : null);

    const after = sentence.after || '';
    const gapAfter = after && !STARTS_WITH_PUNCTUATION.test(after) ? ' ' : '';

    container.replaceChildren(
      h('p', { class: 'step-counter' }, `Sentence ${sentenceIndex + 1} / ${topic.sentences.length}`),
      h('p', { class: 'sentence-line' }, `${sentence.before} `, chip, `${gapAfter}${after}`),
      h('div', { class: 'button-row' },
        h('button', { class: 'btn btn-soft', disabled: sentenceIndex === 0, onclick: () => move(-1) }, '← Câu trước'),
        h('button', { class: 'btn btn-big', disabled: sentence.options.length < 2, onclick: nextOption }, '⟳ Đổi hình'),
        h('button', {
          class: 'btn btn-soft',
          disabled: sentenceIndex === topic.sentences.length - 1,
          onclick: () => move(1),
        }, 'Câu sau →')));
  }

  function nextOption() {
    const sentence = topic.sentences[sentenceIndex];
    optionIndex = (optionIndex + 1) % sentence.options.length;
    revealed = false;
    draw();
  }

  function move(delta) {
    sentenceIndex += delta;
    optionIndex = 0;
    revealed = false;
    draw();
  }

  draw();
}
