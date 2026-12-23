// Game · Match: tap a picture, then its word (or the other way round). 4 pairs per round.
import { h, shuffle, shakeElement, doneBanner } from '../dom-helpers.js';
import { playCorrect } from '../sound-effects.js';
import { readAloud, stopSpeaking } from '../speak-word.js';
import { wordPicture } from '../components/word-picture.js';

const PAIRS_PER_ROUND = 4;

export function renderMatch(container, topic) {
  function start() {
    const words = shuffle(topic.words).slice(0, PAIRS_PER_ROUND);
    let picked = null;
    let matched = 0;

    const makeTile = (word, side, label) => {
      const tile = h('button', { class: `match-tile match-${side}`, onclick: () => choose(tile, word, side) }, label);
      return tile;
    };
    const pictures = shuffle(words).map((word) => makeTile(word, 'pic', wordPicture(word)));
    const labels = shuffle(words).map((word) => makeTile(word, 'word', word.text));

    container.replaceChildren(
      h('p', { class: 'game-hint' }, 'Tap a picture, then tap its word.'),
      h('div', { class: 'match-board' },
        h('div', { class: 'match-col' }, pictures),
        h('div', { class: 'match-col' }, labels)));

    function choose(tile, word, side) {
      if (tile.disabled) return;
      if (!picked || picked.side === side) {
        picked?.tile.classList.remove('is-picked');
        picked = { tile, word, side };
        tile.classList.add('is-picked');
        return;
      }
      if (picked.word === word) {
        readAloud(word.text);
        [picked.tile, tile].forEach((t) => {
          t.classList.remove('is-picked');
          t.classList.add('is-matched');
          t.disabled = true;
        });
        matched += 1;
        if (matched === words.length) {
          container.append(doneBanner('All matched! Say each word again.', start, '🔁 Chơi lại'));
        } else {
          playCorrect();
        }
      } else {
        shakeElement(tile);
        shakeElement(picked.tile);
        picked.tile.classList.remove('is-picked');
      }
      picked = null;
    }
  }

  start();
  return stopSpeaking;
}
