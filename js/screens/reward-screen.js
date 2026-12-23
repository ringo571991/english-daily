// End of lesson: the parent gives 1–3 stars and picks a praise line; the child gets the topic sticker.
import { h, navigate } from '../dom-helpers.js';
import { getTopic } from '../topics/topics-content-index.js';
import { playCheer } from '../sound-effects.js';
import { completeTopic } from '../progress-storage.js';

const PRAISES = [
  'Great speaking!',
  'You remembered all the words!',
  'Super sentences!',
  'Wonderful answers!',
  'I am proud of you!',
  'Good try! Keep going!',
];

export function renderReward(app, numberText) {
  const topic = getTopic(Number(numberText));
  if (!topic) {
    navigate('#/');
    return;
  }
  let stars = 0;
  let praise = PRAISES[0];

  const starButtons = [1, 2, 3].map((n) => h('button', {
    class: 'star-btn',
    'aria-label': `${n} sao`,
    onclick: () => { stars = n; draw(); },
  }, '⭐'));
  const praiseButtons = PRAISES.map((text) => h('button', {
    class: 'praise-btn',
    onclick: () => { praise = text; draw(); },
  }, text));
  const giveButton = h('button', { class: 'btn btn-good btn-big', disabled: true, onclick: give }, '🎁 Trao hình dán');

  const panel = h('section', { class: 'reward-panel' },
    h('h1', {}, `🎉 ${topic.icon} ${topic.title}`),
    h('p', { class: 'reward-sub' }, 'Bố mẹ chọn số sao và một lời khen cho bé:'),
    h('div', { class: 'star-row' }, starButtons),
    h('div', { class: 'praise-list' }, praiseButtons),
    giveButton);
  app.append(h('div', { class: 'reward-screen' }, panel));
  draw();

  function draw() {
    starButtons.forEach((button, i) => button.classList.toggle('is-on', i < stars));
    praiseButtons.forEach((button) => button.classList.toggle('is-on', button.textContent === praise));
    giveButton.disabled = stars === 0;
  }

  function give() {
    playCheer();
    const result = completeTopic(topic.number, stars, topic.sticker);
    const children = [
      result.saved
        ? null
        : h('p', { class: 'streak-note' }, '⚠️ iPad không lưu được tiến độ (có thể đang mở ở chế độ duyệt riêng tư).'),
      h('div', { class: 'sticker-reveal' }, topic.sticker),
      h('p', { class: 'praise-big' }, praise),
      h('p', { class: 'reward-stars' }, '⭐'.repeat(stars)),
      result.streakSticker
        ? h('p', { class: 'streak-note' }, `🏆 ${result.streak} ngày học liên tiếp! Bé nhận thêm một hình dán đặc biệt.`)
        : null,
      result.newTopicSticker
        ? null
        : h('p', { class: 'reward-sub' }, 'Bé đã có hình dán của bài này. Học bài mới để nhận hình dán mới nhé!'),
      h('div', { class: 'button-row' },
        h('button', { class: 'btn', onclick: () => navigate('#/stickers') }, '📒 Dán vào sổ'),
        h('button', { class: 'btn btn-soft', onclick: () => navigate('#/') }, '🏠 Home')),
    ];
    panel.replaceChildren(...children.filter(Boolean));
  }
}
