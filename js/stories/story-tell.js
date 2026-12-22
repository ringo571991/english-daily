// Story · Talk: the child retells the story beside its picture, with sentence starters,
// questions for the parent to ask, and an optional recording.
import { h, doneBanner } from '../dom-helpers.js';
import { renderMyTurn } from '../steps/my-turn-step.js';
import { completePrivateLesson } from '../progress-storage.js';

// The books mix stories with facts about nature and history, so the starters fit both.
const STARTERS = [
  'This story is about ___.',
  'In the picture, I can see ___.',
  'First, ___. Then, ___.',
  'In the end, ___.',
  'I like ___ because ___.',
];
const QUESTIONS = [
  ['👀', 'Who is in the story? What do they look like?'],
  ['📍', 'Where are they?'],
  ['🏃', 'What are they doing?'],
  ['🎨', 'What colours can you see?'],
  ['😊', 'How do they feel? Why?'],
  ['💡', 'What new thing did you learn?'],
  ['🙋', 'Do you do this too? Tell me about you.'],
];

export function renderStoryTell(stage, story) {
  const talk = h('div', { class: 'movers-talk' });
  const finish = h('div', { class: 'button-row' },
    h('button', { class: 'btn btn-good', onclick: complete }, '⭐ Bé kể xong'));

  function complete() {
    myTurn.stop();
    const { streakSticker } = completePrivateLesson('stories', `${story.month}-${story.day}`);
    finish.replaceChildren(
      doneBanner(streakSticker ? 'Great reading! 7 days in a row: 🏆 sticker!' : 'Great reading!'),
      h('a', { class: 'btn', href: '#/stories' }, '← Các truyện'));
  }

  const picture = story.pages[1];
  stage.replaceChildren(h('div', { class: 'movers-split' },
    picture
      ? h('div', { class: 'movers-pictures' }, h('figure', { class: 'movers-picture' }, h('img', { src: picture, alt: story.title })))
      : h('div', { class: 'movers-card' }, h('span', { class: 'movers-icon' }, '🎧'), h('p', { class: 'movers-ask' }, story.title)),
    h('div', { class: 'movers-panel' },
      talk,
      h('details', { class: 'movers-model' },
        h('summary', {}, '💡 Câu hỏi gợi ý cho bố mẹ'),
        QUESTIONS.map(([icon, text]) => h('p', {}, `${icon} ${text}`))),
      finish)));

  const myTurn = renderMyTurn(talk, {
    number: `story-${story.month}-${story.day}`,
    heading: 'Tell me the story!',
    myTurn: picture ? STARTERS : STARTERS.filter((line) => !line.includes('picture')),
  });
  return myTurn;
}
