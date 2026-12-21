// Game · Act It Out: the parent secretly reads a card and acts it out; the child
// guesses and says the sentence. Cards cycle: cover → parent → guess → answer.
import { h, shuffle } from '../dom-helpers.js';

export function renderActItOut(container, topic) {
  let deck = shuffle(topic.actions);
  let index = 0;

  const button = (label, onclick) => h('button', { class: 'btn btn-big', onclick }, label);

  function draw(phase) {
    const action = deck[index];
    let cardContent;
    let next;

    if (phase === 'cover') {
      cardContent = [h('span', { class: 'act-big' }, '🤫'), h('p', {}, 'Bố mẹ xem thẻ, bé đừng nhìn nhé!')];
      next = button('👀 Xem thẻ (bố mẹ)', () => draw('parent'));
    } else if (phase === 'parent') {
      cardContent = [
        h('span', { class: 'act-big' }, action.emoji),
        h('p', { class: 'act-instruction' }, action.act),
        h('p', { class: 'act-answer-small' }, `Bé cần nói: ${action.answer}`),
      ];
      next = button('🙈 Đã nhớ, che lại', () => draw('guess'));
    } else if (phase === 'guess') {
      cardContent = [h('span', { class: 'act-big' }, '🎭'), h('p', { class: 'act-prompt' }, topic.actPrompt || 'What am I doing?')];
      next = button('💡 Show answer', () => draw('answer'));
    } else {
      cardContent = [
        h('span', { class: 'act-big' }, action.emoji),
        h('p', { class: 'act-prompt' }, action.answer),
        topic.actReply ? h('p', { class: 'act-reply' }, topic.actReply) : null,
      ];
      next = button('Next ➜', nextCard);
    }

    container.replaceChildren(
      h('p', { class: 'game-hint' }, `Card ${index + 1} / ${deck.length}`),
      h('div', { class: `act-card act-${phase}` }, cardContent),
      h('div', { class: 'button-row' }, next));
  }

  function nextCard() {
    index += 1;
    if (index >= deck.length) {
      deck = shuffle(topic.actions);
      index = 0;
    }
    draw('cover');
  }

  draw('cover');
}
