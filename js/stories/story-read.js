// Story · Read: the two book pages with the book's own narration (recorded readers, not a machine).
import { h } from '../dom-helpers.js';
import { audioPlayer } from '../components/audio-player.js';

export function renderStoryRead(stage, story, onTalk) {
  const player = audioPlayer(story.audio, {
    extra: h('button', { class: 'btn', onclick: onTalk }, '🎤 Talk →'),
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
    player.node);

  return player.stop;
}
