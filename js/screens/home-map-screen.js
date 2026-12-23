// Home: the 3-stage road map. Every available topic stays open; the next unfinished one pulses.
import { h, navigate } from '../dom-helpers.js';
import { STAGES } from '../topics/topic-catalog.js';
import { hasTopic } from '../topics/topics-content-index.js';
import { loadProgress, currentStreak } from '../progress-storage.js';
import { holdToOpenButton } from '../components/hold-to-open-button.js';

export function renderHome(app) {
  const progress = loadProgress();
  const name = progress.settings.childName.trim();
  const nextTopic = findNextTopic(progress);

  app.append(h('div', { class: 'home' },
    h('header', { class: 'home-header' },
      h('div', {},
        h('h1', {}, name ? `Hello, ${name}! 👋` : 'Hello! 👋'),
        h('p', { class: 'home-sub' }, 'English for Daily Life')),
      h('div', { class: 'home-actions' },
        h('span', { class: 'streak-chip', title: 'Số ngày học liên tiếp' }, `🔥 ${currentStreak(progress)}`),
        h('button', { class: 'btn btn-soft', onclick: () => navigate('#/stories') }, '📖 Stories'),
        h('button', { class: 'btn btn-soft', onclick: () => navigate('#/units') }, '🎓 Movers'),
        h('button', { class: 'btn btn-soft', onclick: () => navigate('#/movers') }, '🎤 Movers Speaking'),
        h('button', { class: 'btn btn-soft', onclick: () => navigate('#/stickers') }, '📒 Stickers'),
        holdToOpenButton('👨‍👩‍👧 Bố mẹ · giữ 3 giây', () => navigate('#/parent')))),
    STAGES.map((stage) => renderStage(stage, progress, nextTopic))));
}

function findNextTopic(progress) {
  for (const stage of STAGES) {
    for (const topic of stage.topics) {
      if (hasTopic(topic.number) && !progress.topics[topic.number]?.completions) return topic.number;
    }
  }
  return null;
}

function renderStage(stage, progress, nextTopic) {
  const openCount = stage.topics.filter((topic) => hasTopic(topic.number)).length;
  return h('section', { class: `stage stage-${stage.id}` },
    h('h2', { class: 'stage-title' }, `${stage.icon} ${stage.title}`,
      h('small', {}, `${stage.titleVi} · ${openCount}/${stage.topics.length} chủ đề đã có`)),
    h('ol', { class: 'stage-path' }, stage.topics.map((topic) => renderTopicNode(topic, progress, nextTopic))));
}

function renderTopicNode(topic, progress, nextTopic) {
  const available = hasTopic(topic.number);
  const stars = progress.topics[topic.number]?.stars || 0;
  const classes = [
    'topic-node',
    available ? 'is-open' : 'is-soon',
    topic.number === nextTopic ? 'is-next' : '',
    stars ? 'is-done' : '',
  ].join(' ');
  const content = [
    h('span', { class: 'node-icon' }, topic.icon),
    h('span', { class: 'node-title' }, topic.title),
    h('span', { class: 'node-stars' }, available ? '⭐'.repeat(stars) : 'Sắp có'),
  ];
  return h('li', {}, available
    ? h('a', { class: classes, href: `#/lesson/${topic.number}` }, content)
    : h('div', { class: classes, 'aria-disabled': 'true' }, content));
}
