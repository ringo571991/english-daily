// Home: one big card per room, so the child picks what to do today at a glance.
import { h, navigate } from '../dom-helpers.js';
import { loadProgress, currentStreak } from '../progress-storage.js';
import { GRAMMAR_TOPICS } from '../banks/grammar-topics.js';
import { holdToOpenButton } from '../components/hold-to-open-button.js';

const countCompleted = (records) => Object.values(records).filter((record) => record.completions).length;
const countKnown = (records) => Object.values(records).filter(Boolean).length;
const countKeys = (records) => Object.keys(records).length;

// The totals are fixed here because the lists of the locked rooms cannot be read before the password.
const ROOMS = [
  { href: '#/topics', key: 'topics', icon: '💬', title: 'Daily Talk', about: 'Talk about my day', total: 50, unit: 'topics', count: countCompleted },
  { href: '#/stories', key: 'stories', icon: '📖', title: 'Stories', about: 'One story a day', total: 365, unit: 'stories', count: countKeys },
  { href: '#/units', key: 'units', icon: '🎓', title: 'Movers', about: 'Words, grammar and quizzes', total: 50, unit: 'units', count: countCompleted },
  { href: '#/movers', key: 'movers', icon: '🎤', title: 'Movers Speaking', about: 'Look at pictures and speak', total: 59, unit: 'parts', count: countKeys },
  { href: '#/words', key: 'words', icon: '🗂️', title: 'Word Bank', about: 'All the Movers words', total: 752, unit: 'words', count: countKnown },
  { href: '#/grammar', key: 'grammar', icon: '🧩', title: 'Grammar Bank', about: 'All the Movers grammar', total: GRAMMAR_TOPICS.length, unit: 'topics', count: countKeys },
];

export function renderHome(app) {
  const progress = loadProgress();
  const name = progress.settings.childName.trim();
  app.append(h('div', { class: 'home' },
    h('header', { class: 'home-header' },
      h('h1', {}, name ? `Hello, ${name}! 👋` : 'Hello! 👋'),
      h('div', { class: 'home-actions' },
        h('span', { class: 'streak-chip', title: 'Số ngày học liên tiếp' }, `🔥 ${currentStreak(progress)}`),
        h('a', { class: 'btn btn-soft', href: '#/stickers' }, '📒 Stickers'),
        holdToOpenButton('👨‍👩‍👧 Bố mẹ · giữ 3 giây', () => navigate('#/parent')))),
    h('nav', { class: 'home-rooms', 'aria-label': 'Chọn phần học' }, ROOMS.map((room) => roomCard(room, progress)))));
}

function roomCard({ href, key, icon, title, about, total, unit, count }, progress) {
  const done = Math.min(count(progress[key]), total);
  return h('a', { class: `room-card room-${key}`, href },
    h('span', { class: 'room-icon', 'aria-hidden': 'true' }, icon),
    h('strong', { class: 'room-title' }, title),
    h('span', { class: 'room-about' }, about),
    h('span', { class: 'room-bar', 'aria-hidden': 'true' }, h('i', { style: { width: `${(done / total) * 100}%` } })),
    h('span', { class: 'room-count' }, `⭐ ${done} / ${total} ${unit}`));
}
