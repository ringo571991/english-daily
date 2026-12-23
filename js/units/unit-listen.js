// Unit step · Listen: the book's own recording (real voices). Either the child puts names or
// colours on the picture (`targets`), or answers questions beside it. Units without a
// recording have no `audio`: the parent reads the script aloud.
import { h, doneBanner, shakeElement } from '../dom-helpers.js';
import { audioPlayer } from '../components/audio-player.js';
import { playCorrect } from '../sound-effects.js';
import { renderQuestions } from './unit-questions.js';
import { targetSpot, spotMark } from './picture-spots.js';

const WIDE_RATIO = 3; // a long strip of pictures gets the full width, the task goes below
const HINTS = {
  colour: 'Tap a colour, then tap the picture.',
  name: 'Tap a name, then tap the picture.',
  mixed: 'Tap a colour or a word, then tap the picture.',
};

function tokenKind(tokens) {
  const colours = tokens.filter((token) => token.color).length;
  if (!colours) return 'name';
  return colours === tokens.length ? 'colour' : 'mixed';
}

export function renderUnitListen(stage, unit, { done, next }) {
  const { listen } = unit;
  const player = listen.audio ? audioPlayer(listen.audio, { cues: listen.cues }) : null;
  const picture = listen.picture && h('div', { class: 'spot-picture' },
    h('img', { src: unit.pictures[listen.picture], alt: '', draggable: 'false', onload: ({ currentTarget: img }) => {
      layout.classList.toggle('is-stacked', img.naturalWidth / img.naturalHeight > WIDE_RATIO);
    } }));
  const task = h('div', { class: 'unit-task' });
  let cleanupTask = null;

  function finish() {
    done();
    task.replaceChildren(doneBanner('Great listening!', start, '🔁 Nghe lại'),
      h('button', { class: 'btn', onclick: next }, 'Next →'));
  }

  function start() {
    cleanupTask?.();
    if (listen.targets) startPlacing();
    else cleanupTask = renderQuestions(task, { questions: listen.questions, pictures: unit.pictures, onSolved: player?.pause, onDone: finish });
  }

  function startPlacing() {
    let picked = null;
    let left = listen.targets.length;
    picture.querySelectorAll('.spot, .spot-mark').forEach((node) => node.remove());

    const tokens = listen.tokens.map((token) => h('button', {
      class: 'unit-token', style: token.color ? `--token: ${token.color}` : null, 'aria-pressed': 'false',
      onclick: (event) => pick(token, event.currentTarget),
    }, token.text));

    function pick(token, button) {
      picked = { token, button };
      tokens.forEach((other) => {
        other.classList.toggle('is-picked', other === button);
        other.setAttribute('aria-pressed', String(other === button));
      });
    }

    function place(target, spot) {
      if (!picked) { tokens.filter((token) => !token.disabled).forEach(shakeElement); return; }
      if (picked.token.text !== target.answer) { shakeElement(picked.button); return; }
      spot.replaceWith(spotMark(target, picked.token));
      picked.button.disabled = true;
      picked.button.classList.remove('is-picked');
      picked = null;
      left -= 1;
      if (!left) player?.pause();
      if (left) playCorrect();
      else finish();
    }

    picture.append(...listen.targets.map((target, i) => targetSpot(target, i, place)));
    task.replaceChildren(
      h('p', { class: 'game-hint' }, HINTS[tokenKind(listen.tokens)]),
      h('div', { class: 'unit-tokens' }, tokens));
  }

  const layout = h('div', { class: `movers-split ${picture ? '' : 'is-stacked'}` },
    picture,
    h('div', { class: 'movers-panel' },
      player?.node,
      task,
      h('details', { class: 'movers-model', open: !player },
        h('summary', {}, player ? '👀 Lời thoại cho bố mẹ' : '🗣️ Bố mẹ đọc cho bé nghe'),
        listen.script.map((line) => h('p', {}, line)))));
  stage.replaceChildren(h('h2', { class: 'step-heading' }, `🎧 ${listen.title}`), layout);
  start();
  return () => {
    cleanupTask?.();
    player?.stop();
  };
}
