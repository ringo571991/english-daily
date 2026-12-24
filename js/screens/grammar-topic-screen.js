// One point of the grammar bank: the summary at a glance, then the lesson and the game when wanted.
import { h, navigate, doneBanner } from '../dom-helpers.js';
import { completeGrammar } from '../progress-storage.js';
import { speakButton, stopSpeaking } from '../speak-word.js';
import { renderGrammarLesson, slideCard } from '../units/grammar-lesson.js';
import { renderQuestions } from '../units/unit-questions.js';
import { GRAMMAR_TOPICS } from '../banks/grammar-topics.js';
import { IRREGULAR_VERBS } from '../banks/irregular-verbs.js';
import { verbQuiz } from '../banks/quiz-questions.js';

// The pictures of a unit stay in its locked file; the bank does without them.
const withoutPictures = (items) => items.map((item) => ({ ...item, picture: null }));

export function renderGrammarTopic(app, key) {
  const topic = GRAMMAR_TOPICS.find((item) => item.key === key);
  if (!topic) { navigate('#/grammar'); return null; }
  const slides = topic.isVerbTable ? null : withoutPictures(topic.slides);
  const stage = h('div', { class: 'lesson-main movers-main' });

  app.append(
    h('header', { class: 'simple-header' },
      h('a', { class: 'btn btn-soft btn-icon', href: '#/grammar', 'aria-label': 'Về kho ngữ pháp' }, '←'),
      h('h1', {}, topic.title)),
    stage);

  function showSummary() {
    stopSpeaking();
    stage.replaceChildren(
      slides ? slideCard(slides.at(-1)) : verbTable(),
      h('div', { class: 'button-row' },
        slides ? h('button', { class: 'btn btn-good btn-big', onclick: showLesson }, '📘 Học bài giảng') : null,
        h('button', { class: 'btn btn-big', onclick: showGame }, '🎲 Chơi')),
      h('p', { class: 'bank-units' }, topic.units.length
        ? ['Có trong bài Movers: ', topic.units.map((unit) => h('a', { class: 'btn btn-soft btn-small', href: `#/units/${unit}/2` }, unit))]
        : '🏆 Gặp trong đề Hippo vòng quốc gia'));
    window.scrollTo(0, 0);
  }

  function showLesson() {
    renderGrammarLesson(stage, {
      slides, game: withoutPictures(topic.game), onGameDone: () => completeGrammar(key),
      onDone: showSummary, doneLabel: '← Về bảng tóm tắt', skipLabel: '← Về bảng tóm tắt',
    });
    window.scrollTo(0, 0);
  }

  function showGame() {
    renderQuestions(stage, {
      questions: slides ? withoutPictures(topic.game) : verbQuiz(),
      onDone: ({ right, total }) => {
        completeGrammar(key);
        stage.replaceChildren(
          doneBanner(`Giỏi quá! ${right} / ${total}`, showGame, '🔁 Chơi lại'),
          h('button', { class: 'btn btn-good', onclick: showSummary }, '← Về bảng tóm tắt'));
      },
    });
    window.scrollTo(0, 0);
  }

  showSummary();
  return stopSpeaking;
}

function verbTable() {
  return h('div', { class: 'movers-card verb-card' },
    h('p', { class: 'lesson-note' }, '💡 Những từ này không thêm -ed. Mỗi ngày bé học thuộc hai, ba cặp thôi. Ba từ learn, dream, spell viết hai cách đều đúng: learned hoặc learnt, dreamed hoặc dreamt, spelled hoặc spelt.'),
    h('div', { class: 'verb-table' }, IRREGULAR_VERBS.map(([verb, past, meaning, sound]) => h('p', {},
      speakButton(`${verb}, ${sound || past.replace(' / ', ', ')}`, { className: 'grammar-speak' }),
      h('span', {}, h('b', {}, `${verb} → `, h('strong', { class: 'grammar-mark' }, past)), h('small', {}, meaning))))));
}
