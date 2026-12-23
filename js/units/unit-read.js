// Unit step · Read: a picture or a short text from the book, with questions beside it.
import { h, doneBanner } from '../dom-helpers.js';
import { renderQuestions } from './unit-questions.js';
import { spotMark } from './picture-spots.js';

export function renderUnitRead(stage, unit, { done, next }) {
  const { read, listen } = unit;
  const task = h('div', { class: 'unit-task' });
  let cleanupTask = null;

  function start() {
    cleanupTask = renderQuestions(task, { questions: read.questions, pictures: unit.pictures, onDone: finish });
  }

  function finish({ right, total }) {
    done();
    task.replaceChildren(doneBanner(`Great reading! ${right} / ${total}`, start),
      h('button', { class: 'btn', onclick: next }, 'Next →'));
  }

  stage.replaceChildren(
    h('h2', { class: 'step-heading' }, `📖 ${read.title}`),
    h('div', { class: `movers-split ${read.wide ? 'is-stacked' : ''}` },
      h('div', { class: 'unit-reading' },
        h('div', { class: 'spot-picture' },
          h('img', { src: unit.pictures[read.picture], alt: '', draggable: 'false' }),
          // The names found in the Listen step, needed again to answer.
          read.labelled ? listen.targets.map((target) => spotMark(target, { text: target.answer })) : null),
        read.text ? h('div', { class: 'unit-text' }, read.text.map((paragraph) => h('p', {}, paragraph))) : null),
      task));
  start();
  return () => cleanupTask?.();
}
