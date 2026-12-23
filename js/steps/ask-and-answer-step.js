// Step 3 · Ask & Answer: the parent reads the question, the child answers in a full
// sentence, then they swap roles. 🔊 reads the question aloud when the parent is unsure.
import { h } from '../dom-helpers.js';
import { speakButton, stopSpeaking } from '../speak-word.js';

export function renderAskAndAnswer(container, topic) {
  let index = 0;
  let swapped = false;
  let showHint = false;

  function draw() {
    stopSpeaking();
    const question = topic.questions[index];
    container.replaceChildren(
      h('div', { class: `role-banner ${swapped ? 'is-swapped' : ''}` },
        swapped ? '🧒 Bé hỏi  →  👨‍👩‍👧 Bố mẹ trả lời' : '👨‍👩‍👧 Bố mẹ hỏi  →  🧒 Bé trả lời'),
      h('div', { class: 'question-card' },
        h('span', { class: 'question-count' }, `${index + 1} / ${topic.questions.length}`),
        h('p', { class: 'question-text' }, question.ask),
        speakButton(question.ask, { className: 'btn btn-soft question-speak', label: '🔊 Nghe câu hỏi' })),
      showHint
        ? h('p', { class: 'answer-hint' }, `💡 ${question.answer}`)
        : h('button', { class: 'btn btn-soft', onclick: () => { showHint = true; draw(); } }, '💡 Gợi ý trả lời'),
      h('div', { class: 'button-row' },
        h('button', { class: 'btn btn-soft', disabled: index === 0, onclick: () => move(-1) }, '← Câu trước'),
        h('button', { class: 'btn', onclick: swapRoles }, '🔄 Đổi vai'),
        h('button', {
          class: 'btn btn-soft',
          disabled: index === topic.questions.length - 1,
          onclick: () => move(1),
        }, 'Câu sau →')));
  }

  function swapRoles() {
    swapped = !swapped;
    showHint = false;
    draw();
  }

  function move(delta) {
    index += delta;
    showHint = false;
    draw();
  }

  draw();
  return stopSpeaking;
}
