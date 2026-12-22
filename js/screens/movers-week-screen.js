// One Movers week: three exam parts, each with "answer questions" and "talk by yourself".
import { h, navigate } from '../dom-helpers.js';
import { openWithSavedKey, loadPrivateLesson } from '../private-lessons.js';
import { renderMoversQuestions } from '../movers/movers-questions.js';
import { renderMoversTell } from '../movers/movers-tell.js';

const PART_KINDS = {
  differences: { icon: '🔍', name: 'Find the differences' },
  story: { icon: '📖', name: 'Tell the story' },
  describe: { icon: '🖼️', name: 'Talk about the picture' },
};

export function renderMoversWeek(app, weekText, partText = '1') {
  const week = Number(weekText);
  let disposed = false;
  let cleanupStage = null;
  const page = h('div', { class: 'lesson' }, h('p', { class: 'movers-note' }, 'Đang mở…'));
  app.append(page);

  async function load() {
    try {
      const vault = await openWithSavedKey();
      if (disposed) return;
      const entry = vault.index?.find((item) => item.week === week);
      if (!entry) { navigate('#/movers'); return; }
      const lesson = await loadPrivateLesson(entry.name);
      if (!disposed) draw(lesson);
    } catch (err) {
      console.warn(err);
      if (disposed) return;
      page.replaceChildren(h('div', { class: 'error-view' },
        h('p', {}, 'Chưa tải được bài này. Kiểm tra mạng rồi thử lại nhé.'),
        h('button', { class: 'btn', onclick: load }, '🔁 Thử lại'),
        h('a', { class: 'btn btn-soft', href: '#/movers' }, '← Các tuần')));
    }
  }

  function draw(lesson) {
    const partIndex = Math.min(Math.max(Number(partText) - 1, 0), lesson.parts.length - 1);
    const part = lesson.parts[partIndex];
    const kind = PART_KINDS[part.kind];
    const stage = h('div', { class: 'lesson-main movers-main' });
    const tabs = h('div', { class: 'step-tabs' });

    const modes = [
      ['❓ Questions', () => renderMoversQuestions(stage, part, () => show(1))],
      ['🎤 Talk', () => renderMoversTell(stage, part, { week, part: partIndex + 1 })],
    ];

    function show(active) {
      cleanupStage?.();
      tabs.replaceChildren(...modes.map(([label], i) => h('button', {
        class: `step-tab ${i === active ? 'is-active' : ''}`, onclick: () => show(i),
      }, label)));
      cleanupStage = modes[active][1]() || null;
      window.scrollTo(0, 0);
    }

    page.replaceChildren(
      h('header', { class: 'lesson-header' },
        h('a', { class: 'btn btn-soft btn-icon', href: '#/movers', 'aria-label': 'Về danh sách tuần' }, '←'),
        h('h1', { class: 'lesson-title' }, `Week ${week} · ${part.title || kind.name}`),
        tabs),
      stage,
      h('footer', { class: 'lesson-footer movers-footer' },
        h('nav', { class: 'step-tabs', 'aria-label': 'Các phần' }, lesson.parts.map((item, i) => h('a', {
          class: `step-tab ${i === partIndex ? 'is-active' : ''}`, href: `#/movers/${week}/${i + 1}`,
        }, `${PART_KINDS[item.kind].icon} Part ${i + 1}`)))));
    show(0);
  }

  load();
  return () => {
    disposed = true;
    cleanupStage?.();
  };
}
