// Step 4 · Play: a menu of sound-free games. Games needing extra topic data
// (an ordered sequence, acting cards) only appear when the topic provides it.
import { h } from '../dom-helpers.js';
import { renderPutInOrder } from '../games/put-in-order-game.js';
import { renderWhatsMissing } from '../games/whats-missing-game.js';
import { renderActItOut } from '../games/act-it-out-game.js';
import { renderMatch } from '../games/match-picture-word-game.js';

export function renderPlay(container, topic) {
  const games = [
    topic.order?.length && { name: 'Put in Order', icon: '🔢', vi: 'Xếp tranh theo thứ tự', render: renderPutInOrder },
    { name: "What's Missing?", icon: '🙈', vi: 'Tranh nào biến mất?', render: renderWhatsMissing },
    topic.actions?.length && { name: 'Act It Out', icon: '🎭', vi: 'Bố mẹ diễn, bé đoán', render: renderActItOut },
    { name: 'Match', icon: '🔗', vi: 'Ghép tranh với chữ', render: renderMatch },
  ].filter(Boolean);

  let cleanupGame = null;

  function stopGame() {
    if (typeof cleanupGame === 'function') cleanupGame();
    cleanupGame = null;
  }

  function showMenu() {
    stopGame();
    container.replaceChildren(
      h('h2', { class: 'step-heading' }, "Let's play!"),
      h('div', { class: 'game-menu' }, games.map((game) => h('button', {
        class: 'game-choice',
        onclick: () => openGame(game),
      },
      h('span', { class: 'game-icon' }, game.icon),
      h('strong', {}, game.name),
      h('small', {}, game.vi)))));
  }

  function openGame(game) {
    stopGame();
    const area = h('div', { class: 'game-area' });
    container.replaceChildren(
      h('div', { class: 'game-top' },
        h('button', { class: 'btn btn-soft btn-small', onclick: showMenu }, '← Trò khác'),
        h('h2', { class: 'step-heading' }, `${game.icon} ${game.name}`)),
      area);
    cleanupGame = game.render(area, topic);
  }

  showMenu();
  return stopGame;
}
