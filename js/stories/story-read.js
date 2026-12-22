// Story · Read: the two book pages with the book's own narration (recorded readers, not a machine).
import { h } from '../dom-helpers.js';

const BACK_SECONDS = 5;
const SLOW_RATE = 0.8;

export function renderStoryRead(stage, story, onTalk) {
  const audio = new Audio(story.audio);
  const progress = h('progress', { class: 'story-progress', max: 1, value: 0, 'aria-label': 'Đã nghe đến đâu' });
  const playButton = h('button', { class: 'btn btn-good', onclick: toggle }, '▶ Listen');
  const slowButton = h('button', { class: 'btn btn-soft', 'aria-pressed': 'false', onclick: toggleSlow }, '🐢 Slow');
  const status = h('p', { class: 'record-status', role: 'status' });

  function toggle() {
    if (!audio.paused) { audio.pause(); return; }
    status.textContent = '';
    audio.play().catch((err) => {
      if (err.name === 'AbortError') return; // paused before it started
      console.warn(err);
      status.textContent = 'Chưa phát được tiếng. Bấm lại nhé.';
    });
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

  stage.replaceChildren(
    story.pages.length
      ? h('div', { class: 'story-book' }, story.pages.map((src, i) => h('button', {
        class: 'story-page', 'aria-label': `Phóng to trang ${i + 1}`,
        onclick: (event) => event.currentTarget.classList.toggle('is-zoomed'),
      }, h('img', { src, alt: `${story.title}, page ${i + 1}` }))))
      : h('div', { class: 'movers-card story-no-page' },
        h('span', { class: 'movers-icon' }, '🎧'),
        h('p', { class: 'movers-ask' }, story.title),
        h('p', {}, 'Listen to the story. (Sách quét thiếu trang này nên chỉ có tiếng.)')),
    h('div', { class: 'story-player' },
      h('button', { class: 'btn btn-soft', onclick: () => { audio.currentTime = Math.max(0, audio.currentTime - BACK_SECONDS); } }, `↩ ${BACK_SECONDS}s`),
      playButton, slowButton, progress,
      h('button', { class: 'btn', onclick: onTalk }, '🎤 Talk →')),
    status);

  return () => {
    audio.pause();
    audio.removeAttribute('src'); // lets Safari free the sound
    audio.load();
  };
}
