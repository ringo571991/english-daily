// One daily story: read the two book pages with the narrator, then retell it.
import { h, navigate } from '../dom-helpers.js';
import { openWithSavedKey, loadStoryIndex, loadStory, loadErrorText } from '../private-lessons.js';
import { findStory, neighbourStory, storyLabel } from '../stories/story-order.js';
import { renderStoryRead } from '../stories/story-read.js';
import { renderStoryTell } from '../stories/story-tell.js';

export function renderStory(app, monthText, dayText) {
  const month = Number(monthText);
  const day = Number(dayText);
  const urls = [];
  let disposed = false;
  let cleanupStage = null;
  const page = h('div', { class: 'lesson' }, h('p', { class: 'movers-note' }, 'Đang mở truyện…'));
  app.append(page);

  async function load() {
    try {
      const vault = await openWithSavedKey();
      const months = vault.state === 'open' ? await loadStoryIndex() : null;
      if (disposed) return;
      const found = months && findStory(months, month, day);
      if (!found?.story) { navigate('#/stories'); return; }
      const { pages, audio } = await loadStory(found.month, found.story);
      if (disposed) return;
      const toUrl = (blob) => { const url = URL.createObjectURL(blob); urls.push(url); return url; };
      draw(months, { month, day, title: found.story.title, pages: pages.map(toUrl), audio: toUrl(audio) });
    } catch (err) {
      console.warn(err);
      if (disposed) return;
      page.replaceChildren(h('div', { class: 'error-view' },
        h('p', {}, loadErrorText(err)),
        h('button', { class: 'btn', onclick: load }, '🔁 Thử lại'),
        h('a', { class: 'btn btn-soft', href: '#/stories' }, '← Các truyện')));
    }
  }

  function draw(months, story) {
    const stage = h('div', { class: 'lesson-main movers-main' });
    const tabs = h('div', { class: 'step-tabs' });
    const modes = [
      ['📖 Read', () => renderStoryRead(stage, story, () => show(1))],
      ['🎤 Talk', () => renderStoryTell(stage, story)],
    ];

    function show(active) {
      cleanupStage?.();
      tabs.replaceChildren(...modes.map(([label], i) => h('button', {
        class: `step-tab ${i === active ? 'is-active' : ''}`, onclick: () => show(i),
      }, label)));
      cleanupStage = modes[active][1]();
      window.scrollTo(0, 0);
    }

    const link = (step, label) => {
      const other = neighbourStory(months, month, day, step);
      return other && h('a', { class: 'step-tab', href: `#/stories/${other.month.month}/${other.story.day}` }, label(other.story.title));
    };
    page.replaceChildren(
      h('header', { class: 'lesson-header' },
        h('a', { class: 'btn btn-soft btn-icon', href: '#/stories', 'aria-label': 'Về danh sách truyện' }, '←'),
        h('h1', { class: 'lesson-title' }, `${storyLabel(month, day)} · ${story.title}`),
        tabs),
      stage,
      h('footer', { class: 'lesson-footer movers-footer' },
        h('nav', { class: 'step-tabs', 'aria-label': 'Truyện khác' },
          link(-1, (title) => `← ${title}`), link(1, (title) => `${title} →`))));
    show(0);
  }

  load();
  return () => {
    disposed = true;
    cleanupStage?.();
    urls.forEach((url) => URL.revokeObjectURL(url));
  };
}
