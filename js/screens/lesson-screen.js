// Lesson page: big area for the child on top, a foldable tips strip for the parent,
// and step navigation at the bottom. Each step renders into the big area.
import { h, navigate } from '../dom-helpers.js';
import { getTopic } from '../topics/topics-content-index.js';
import { LESSON_STEPS } from '../steps/lesson-steps-config.js';

let parentStripOpen = true; // remembered while the app stays open

export function renderLesson(app, numberText, stepText = '1') {
  const topic = getTopic(Number(numberText));
  if (!topic) {
    navigate('#/');
    return null;
  }
  const stepIndex = Math.min(Math.max(Number(stepText) - 1, 0), LESSON_STEPS.length - 1);
  const step = LESSON_STEPS[stepIndex];
  const isLast = stepIndex === LESSON_STEPS.length - 1;
  const lessonHref = (index) => `#/lesson/${topic.number}/${index + 1}`;

  const stage = h('div', { class: `lesson-main step-${step.key}` });
  const strip = h('details', {
    class: 'parent-strip',
    open: parentStripOpen,
    ontoggle: () => { parentStripOpen = strip.open; },
  },
  h('summary', {}, '👨‍👩‍👧 Gợi ý cho bố mẹ'),
  h('p', {}, step.tip),
  topic.tips?.[step.key] ? h('p', { class: 'topic-tip' }, `📌 ${topic.tips[step.key]}`) : null);

  app.append(h('div', { class: 'lesson' },
    h('header', { class: 'lesson-header' },
      h('a', { class: 'btn btn-soft btn-icon', href: '#/topics', 'aria-label': 'Về danh sách chủ đề' }, '←'),
      h('h1', { class: 'lesson-title' }, `${topic.icon} ${topic.title}`),
      h('span', { class: 'lesson-step-name' }, `${step.icon} ${step.name}`)),
    stage,
    strip,
    h('footer', { class: 'lesson-footer' },
      stepIndex > 0
        ? h('a', { class: 'btn btn-soft', href: lessonHref(stepIndex - 1) }, '← Back')
        : h('span', { class: 'footer-spacer' }),
      h('nav', { class: 'step-tabs', 'aria-label': 'Các bước' }, LESSON_STEPS.map((s, i) => h('a', {
        class: `step-tab ${i === stepIndex ? 'is-active' : ''}`,
        href: lessonHref(i),
      }, h('span', { class: 'tab-icon' }, s.icon), h('span', { class: 'tab-name' }, s.name)))),
      isLast
        ? h('a', { class: 'btn btn-good', href: `#/reward/${topic.number}` }, '🎉 Finish')
        : h('a', { class: 'btn', href: lessonHref(stepIndex + 1) }, 'Next →'))));

  return step.render(stage, topic);
}
