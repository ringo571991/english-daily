// Grammar bank: every grammar point of Movers and the Hippo extras, grouped, so the child can look one up again.
import { h } from '../dom-helpers.js';
import { loadProgress } from '../progress-storage.js';
import { GRAMMAR_GROUPS, importance } from '../banks/grammar-topics.js';

export function renderGrammarHome(app) {
  const done = loadProgress().grammar;
  app.append(
    h('header', { class: 'simple-header' },
      h('a', { class: 'btn btn-soft btn-icon', href: '#/', 'aria-label': 'Về trang chủ' }, '🏠'),
      h('h1', {}, '🧩 Grammar Bank')),
    h('p', { class: 'bank-legend' }, '⭐⭐ Học trước · ⭐ Học sau · ✅ Đã học'),
    h('div', { class: 'bank' }, GRAMMAR_GROUPS.map((group) => h('section', {},
      h('h2', { class: 'bank-group' }, `${group.icon} ${group.title}`),
      h('div', { class: 'bank-topics' }, group.topics.map((topic) => h('a', { class: 'bank-topic', href: `#/grammar/${topic.key}` },
        h('strong', {}, topic.title),
        h('span', {}, topic.about),
        h('span', { class: 'bank-count', role: 'img', 'aria-label': importance(topic.key) === 2 ? 'Học trước' : 'Học sau' }, '⭐'.repeat(importance(topic.key))),
        done[topic.key] ? h('span', { class: 'bank-done', 'aria-label': 'Đã học' }, '✅') : null)))))));
}
