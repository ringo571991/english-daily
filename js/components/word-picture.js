// The picture of a word: a drawing from the book when the word has one (`src`), else its emoji.
import { h } from '../dom-helpers.js';

export function wordPicture(word) {
  return word.src ? h('img', { class: 'word-picture', src: word.src, alt: '', draggable: 'false' }) : word.emoji;
}
