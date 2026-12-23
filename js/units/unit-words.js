// Unit step · Words: picture cards first, then the Match game with the same words.
import { h } from '../dom-helpers.js';
import { renderLookAndSay } from '../steps/look-and-say-step.js';
import { renderMatch } from '../games/match-picture-word-game.js';

export function renderUnitWords(stage, unit, { done, next }) {
  const topic = { number: unit.unit, words: unit.words.map((word) => ({ ...word, src: unit.pictures[word.picture] })) };
  const area = h('div', { class: 'unit-area' });
  const tabs = h('div', { class: 'step-tabs' });
  let cleanup = null;

  function finishCards() {
    done();
    area.append(h('button', { class: 'btn', onclick: next }, 'Next →'));
  }

  const modes = [
    ['🃏 Cards', () => renderLookAndSay(area, topic, { room: 'units', onAllDone: finishCards })],
    ['🎲 Match', () => renderMatch(area, topic)],
  ];

  function show(active) {
    cleanup?.();
    tabs.replaceChildren(...modes.map(([label], i) => h('button', {
      class: `step-tab ${i === active ? 'is-active' : ''}`, onclick: () => show(i),
    }, label)));
    cleanup = modes[active][1]();
  }

  stage.replaceChildren(tabs, area);
  show(0);
  return () => cleanup?.();
}
