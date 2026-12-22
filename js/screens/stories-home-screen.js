// Daily stories: today's story first, then every day of the chosen month.
import { h, todayKey } from '../dom-helpers.js';
import { loadProgress } from '../progress-storage.js';
import { loadStoryIndex } from '../private-lessons.js';
import { mountFamilyLock } from '../components/family-lock.js';
import { MONTH_NAMES, storyDate, storyForToday } from '../stories/story-calendar.js';

export function renderStoriesHome(app) {
  const body = h('div', { class: 'movers-home stories-home' });
  app.append(
    h('header', { class: 'simple-header' },
      h('a', { class: 'btn btn-soft btn-icon', href: '#/', 'aria-label': 'Về trang chủ' }, '🏠'),
      h('h1', {}, '📖 One Story a Day')),
    body);
  const mount = () => mountFamilyLock(body, {
    emptyNote: 'Chưa có truyện nào trên trang.',
    showContent: async () => {
      const months = await loadStoryIndex();
      return months && storyShelf(months);
    },
  });

  // The Home Screen app can stay open overnight: move on to the new day's story.
  let shownDay = todayKey();
  let unmount = mount();
  const refresh = () => {
    if (document.hidden || shownDay === todayKey()) return;
    shownDay = todayKey();
    unmount();
    unmount = mount();
  };
  document.addEventListener('visibilitychange', refresh);
  return () => {
    document.removeEventListener('visibilitychange', refresh);
    unmount();
  };
}

function storyShelf(months) {
  const done = loadProgress().stories;
  const today = storyForToday(months);
  const tabs = h('nav', { class: 'step-tabs story-months', 'aria-label': 'Chọn tháng' });
  const days = h('ol', { class: 'story-days' });

  function showMonth(chosen) {
    tabs.replaceChildren(...months.map((entry) => h('button', {
      class: `step-tab ${entry === chosen ? 'is-active' : ''}`, onclick: () => showMonth(entry),
    }, MONTH_NAMES[entry.month - 1].slice(0, 3))));
    days.replaceChildren(...chosen.stories.map((story) => h('li', {}, h('a', {
      class: `story-day ${story === today?.story ? 'is-today' : ''}`, href: `#/stories/${chosen.month}/${story.day}`,
    },
      h('strong', {}, story.day),
      h('span', {}, story.title),
      done[`${chosen.month}-${story.day}`] ? h('span', { 'aria-label': 'Đã đọc' }, '⭐') : null))));
  }

  showMonth(today?.month || months[0]);
  return [today ? todayCard(today) : null, tabs, days].filter(Boolean);
}

function todayCard({ month, story }) {
  return h('a', { class: 'story-today', href: `#/stories/${month.month}/${story.day}` },
    h('span', {}, `📅 ${storyDate(month.month, story.day)}`),
    h('strong', {}, story.title),
    h('span', { class: 'btn btn-good' }, '📖 Read today’s story'));
}
