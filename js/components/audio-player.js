// Player for the recordings that come with the books: play/pause, slow, and jumping back.
import { h } from '../dom-helpers.js';

const BACK_SECONDS = 5;
const SLOW_RATE = 0.8;
const LEAD_IN_SECONDS = 0.2; // so the first sound of a question is never cut

// `cues` are the seconds where question 1, 2, 3 … start. Returns { node, pause, stop }.
export function audioPlayer(src, { cues = [], extra = null } = {}) {
  const audio = new Audio(src);
  const progress = h('progress', { class: 'story-progress', max: 1, value: 0, 'aria-label': 'Đã nghe đến đâu' });
  const playButton = h('button', { class: 'btn btn-good', onclick: toggle }, '▶ Listen');
  const slowButton = h('button', { class: 'btn btn-soft', 'aria-pressed': 'false', onclick: toggleSlow }, '🐢 Slow');
  const status = h('p', { class: 'record-status', role: 'status' });

  function play() {
    status.textContent = '';
    audio.play().catch((err) => {
      if (err.name === 'AbortError') return; // paused before it started
      console.warn(err);
      status.textContent = 'Chưa phát được tiếng. Bấm lại nhé.';
    });
  }

  // Safari ignores a jump while it does not know the length yet, as on the very first tap.
  function playFrom(second) {
    const jump = () => { audio.currentTime = Math.max(0, second - LEAD_IN_SECONDS); };
    if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) jump();
    else audio.addEventListener('loadedmetadata', jump, { once: true });
    play();
  }

  function toggle() {
    if (audio.paused) play();
    else audio.pause();
  }

  function toggleSlow() {
    const slow = audio.playbackRate === 1;
    audio.defaultPlaybackRate = slow ? SLOW_RATE : 1;
    audio.playbackRate = audio.defaultPlaybackRate;
    slowButton.classList.toggle('is-on', slow);
    slowButton.setAttribute('aria-pressed', String(slow));
  }

  const showState = () => { playButton.textContent = audio.paused ? '▶ Listen' : '⏸ Pause'; };
  for (const event of ['play', 'pause', 'ended']) audio.addEventListener(event, showState);
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) progress.value = audio.currentTime / audio.duration;
  });

  const node = h('div', { class: 'audio-player' },
    h('div', { class: 'story-player' },
      h('button', { class: 'btn btn-soft', onclick: () => { audio.currentTime = Math.max(0, audio.currentTime - BACK_SECONDS); } }, `↩ ${BACK_SECONDS}s`),
      playButton, slowButton, progress, extra),
    cues.length ? h('div', { class: 'audio-cues' }, cues.map((second, i) => h('button', {
      class: 'btn btn-soft btn-small',
      'aria-label': `Nghe câu ${i + 1}`,
      onclick: () => playFrom(second),
    }, `▶ ${i + 1}`))) : null,
    status);

  return {
    node,
    pause: () => audio.pause(),
    stop() {
      audio.pause();
      audio.removeAttribute('src'); // lets Safari free the sound
      audio.load();
    },
  };
}
