// The picture side of a Movers page: one picture, or the four story panels.
import { h } from '../dom-helpers.js';

// `activePanel` highlights one story panel; leave it out to show all panels equally.
export function moversPictures(part, activePanel) {
  const isStory = part.images.length > 1;
  return h('div', { class: `movers-pictures ${isStory ? 'is-story' : ''}` },
    part.images.map((src, i) => h('div', {
      class: `movers-picture ${isStory && activePanel != null && i !== activePanel ? 'is-dim' : ''}`,
    },
    h('img', { src, alt: isStory ? `Picture ${i + 1}` : 'Picture', draggable: 'false' }),
    isStory ? h('span', { class: 'panel-number' }, i + 1) : null,
    // Names for the left and right picture when the source image does not print them.
    (part.labels || []).map((label) => h('span', { class: 'panel-number' }, label)))));
}
