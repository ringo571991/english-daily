// Daily stories: the next unread story first, then every story of the chosen book.
import { h } from '../dom-helpers.js';
import { loadProgress } from '../progress-storage.js';
import { loadStoryIndex } from '../private-lessons.js';
import { mountFamilyLock } from '../components/family-lock.js';
import { nextStory, storyLabel } from '../stories/story-order.js';

export function renderStoriesHome(app) {
  const body = h('div', { class: 'movers-home stories-home' });
  app.append(
    h('header', { class: 'simple-header' },
      h('a', { class: 'btn btn-soft btn-icon', href: '#/', 'aria-label': 'Về trang chủ' }, '🏠'),
      h('h1', {}, '📖 One Story a Day')),
    body);
  return mountFamilyLock(body, {
    emptyNote: 'Chưa có truyện nào trên trang.',
    showContent: async () => {
      const months = await loadStoryIndex();
      return months && storyShelf(months);
    },
  });
}

function storyShelf(months) {
  const done = loadProgress().stories;
  const next = nextStory(months, done);
  const tabs = h('nav', { class: 'step-tabs story-months', 'aria-label': 'Chọn sách' });
  const list = h('ol', { class: 'story-days' });

  function showBook(chosen) {
    tabs.replaceChildren(...months.map((entry) => h('button', {
      class: `step-tab ${entry === chosen ? 'is-active' : ''}`, onclick: () => showBook(entry),
    }, `Book ${entry.month}`)));
    list.replaceChildren(...chosen.stories.map((story) => h('li', {}, h('a', {
      class: `story-day ${story === next?.story ? 'is-next' : ''}`, href: `#/stories/${chosen.month}/${story.day}`,
    },
      h('strong', {}, story.day),
      h('span', {}, story.title),
      done[`${chosen.month}-${story.day}`] ? h('span', { 'aria-label': 'Đã đọc' }, '⭐') : null))));
  }

  showBook(next?.month || months[0]);
  return [next ? nextCard(next) : null, tabs, list].filter(Boolean);
}

function nextCard({ month, story }) {
  return h('a', { class: 'story-today', href: `#/stories/${month.month}/${story.day}` },
    h('span', {}, storyLabel(month.month, story.day)),
    h('strong', {}, story.title),
    h('span', { class: 'btn btn-good' }, '📖 Read the next story'));
}
