// Movers speaking room: the list of weeks, behind the family password.
import { h } from '../dom-helpers.js';
import { loadProgress } from '../progress-storage.js';
import { mountFamilyLock } from '../components/family-lock.js';

const DEFAULT_PARTS = 3; // for vaults locked before the part count was stored

export function renderMoversHome(app) {
  const body = h('div', { class: 'movers-home' });
  app.append(
    h('header', { class: 'simple-header' },
      h('a', { class: 'btn btn-soft btn-icon', href: '#/', 'aria-label': 'Về trang chủ' }, '🏠'),
      h('h1', {}, '🎓 Movers Speaking')),
    body);
  return mountFamilyLock(body, { showContent: weekList, emptyNote: 'Chưa có bài Movers nào trên trang.' });
}

function weekList(index) {
  const done = loadProgress().movers;
  return [h('ol', { class: 'movers-weeks' }, index.map(({ week, title, parts = DEFAULT_PARTS }) => {
    const finished = Array.from({ length: parts }, (_, i) => Boolean(done[`${week}-${i + 1}`]));
    return h('li', {}, h('a', { class: 'movers-week', href: `#/movers/${week}/1` },
      h('strong', {}, `Week ${week}`),
      h('span', {}, title),
      h('span', { class: 'movers-stars', 'aria-label': `Xong ${finished.filter(Boolean).length} phần` },
        finished.map((ok) => (ok ? '⭐' : '☆')).join(' '))));
  }))];
}
