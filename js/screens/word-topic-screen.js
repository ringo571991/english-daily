// One topic of the word bank (or #/words/review: the words missed in a quiz, #/words/hippo: the contest words): cards to look and listen, then a quiz.
import { h, navigate, doneBanner } from '../dom-helpers.js';
import { loadProgress, recordWordQuiz } from '../progress-storage.js';
import { loadWordBank, loadPrivateLesson } from '../private-lessons.js';
import { speakButton, stopSpeaking, readAloud } from '../speak-word.js';
import { mountFamilyLock } from '../components/family-lock.js';
import { renderQuestions } from '../units/unit-questions.js';
import { highlighted, plainText } from '../units/highlighted-text.js';
import { wordQuiz } from '../banks/quiz-questions.js';

export function renderWordTopic(app, key) {
  const title = h('h1', {}, '🗂️');
  const body = h('div', { class: 'movers-home bank' });
  app.append(
    h('header', { class: 'simple-header' },
      h('a', { class: 'btn btn-soft btn-icon', href: '#/words', 'aria-label': 'Về kho từ' }, '←'), title),
    body);
  const cleanup = mountFamilyLock(body, {
    emptyNote: 'Chưa có kho từ nào trên trang.',
    showContent: async () => {
      const topics = await loadWordBank();
      if (!topics) return null;
      const gathered = GATHERED[key]?.(topics);
      const topic = gathered || topics.find((item) => item.key === key);
      if (!topic?.words.length) { navigate('#/words'); return []; }
      const sources = gathered ? topics.filter((item) => item.words.some((word) => word.picture && topic.words.includes(word))) : [topic];
      const files = await Promise.all(sources.filter((item) => item.words.some((word) => word.picture))
        .map((item) => loadPrivateLesson(`words-${item.key}`)));
      title.textContent = `${topic.icon} ${topic.title}`;
      return [topicArea(topic, topics, Object.assign({}, ...files))];
    },
  });
  return () => { cleanup(); stopSpeaking(); };
}

// Topics made of words from all the others.
const GATHERED = { review: reviewTopic, hippo: hippoTopic };

function hippoTopic(topics) {
  return { key: 'hippo', icon: '🏆', title: 'Hippo', words: topics.flatMap((topic) => topic.words).filter((word) => word.hippo) };
}

function reviewTopic(topics) {
  const known = loadProgress().words;
  const missed = new Map(topics.flatMap((topic) => topic.words).filter((word) => known[word.text] === false).map((word) => [word.text, word]));
  return { key: 'review', icon: '🔁', title: 'Review', words: [...missed.values()] };
}

function topicArea(topic, topics, pictures) {
  const area = h('div', { class: 'unit-area' });
  const others = topic.key === 'review' ? topics.flatMap((item) => item.words) : topic.words;

  function showCards() {
    stopSpeaking();
    const known = loadProgress().words;
    const grid = h('div', { class: 'word-grid' }, topic.words.map((word) => wordCard(word, word.picture && pictures[word.text], known[word.text])));
    area.replaceChildren(
      h('div', { class: 'button-row' },
        h('button', { class: 'btn btn-good btn-big', onclick: showQuiz }, '🎲 Quiz'),
        h('button', { class: 'btn btn-soft', onclick: () => grid.classList.toggle('shows-meanings') }, '👀 Hiện / ẩn nghĩa')),
      h('p', { class: 'game-hint' }, 'Chạm vào thẻ để nghe và xem nghĩa.'),
      grid);
    window.scrollTo(0, 0);
  }

  function showQuiz() {
    const questions = wordQuiz(topic.words, others, loadProgress().words, (word) => Boolean(word.picture && pictures[word.text]));
    renderQuestions(area, {
      questions, pictures,
      onDone: ({ right, total, missed }) => {
        recordWordQuiz(questions.map((question) => question.answer), missed.map((question) => question.answer));
        area.replaceChildren(
          doneBanner(`Well done! ${right} / ${total}`, topic.key === 'review' ? null : showQuiz, '🎲 Quiz nữa'),
          missed.length ? h('p', { class: 'lesson-say' }, `🔁 Ôn lại: ${missed.map((question) => question.answer).join(', ')}`) : '',
          topic.key === 'review'
            ? h('a', { class: 'btn btn-good', href: '#/words' }, '← Word Bank')
            : h('button', { class: 'btn btn-good', onclick: showCards }, '🃏 Xem lại các từ'));
      },
    });
    window.scrollTo(0, 0);
  }

  showCards();
  return area;
}

// A word without any picture shows its meaning from the start, and an example if it has one: 🔊 reads both.
function wordCard(word, src, known) {
  const hasImage = src || word.emoji;
  const card = h('div', { class: `bank-card ${hasImage ? '' : 'is-open'}`, onclick: () => { card.classList.add('is-open'); readAloud(word.text); } },
    word.hippo ? h('span', { class: 'bank-hippo', role: 'img', 'aria-label': 'Từ thi Hippo' }, '🏆') : null,
    src ? h('img', { src, alt: '', draggable: 'false' }) : word.emoji ? h('span', { class: `bank-emoji ${word.emoji.includes(' ') ? 'is-group' : ''}` }, word.emoji)
      : word.example ? h('span', { class: 'bank-example' }, h('span', {}, highlighted(word.example))) : null,
    h('b', {}, word.text),
    word.phonetic ? h('small', {}, word.phonetic) : null,
    h('span', { class: 'bank-meaning' }, word.meaning),
    speakButton(word.example ? `${word.text}. ${plainText(word.example)}` : word.text, { className: 'grammar-speak' }),
    known ? h('span', { class: 'bank-done', 'aria-label': 'Đã nhớ' }, '⭐') : null);
  return card;
}
