// Step 4 · Play: a menu of sound-free games. Each procedure in the topic's `orders`
// becomes its own Put in Order game.
import { h } from '../dom-helpers.js';
import { renderPutInOrder } from '../games/put-in-order-game.js';
import { renderPictureTalk } from '../games/picture-talk-game.js';
import { renderMatch } from '../games/match-picture-word-game.js';

export function renderPlay(container, topic) {
  const games = [
    ...(topic.orders || []).filter((procedure) => procedure.steps?.length).map((procedure) => ({
      name: procedure.title,
      icon: '🔢',
      vi: `Xếp ${procedure.steps.length} bước theo thứ tự`,
      render: (area) => renderPutInOrder(area, procedure),
    })),
    { name: 'Picture Talk', icon: '🖼️', vi: 'Nhìn tranh, nói cả câu', render: renderPictureTalk },
    { name: 'Match', icon: '🔗', vi: 'Ghép tranh với chữ', render: renderMatch },
  ];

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
