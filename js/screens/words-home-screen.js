// Word bank: all Movers words by topic, a search box and the words the child missed, behind the family password.
import { h } from '../dom-helpers.js';
import { loadProgress } from '../progress-storage.js';
import { loadWordBank } from '../private-lessons.js';
import { speakButton, stopSpeaking } from '../speak-word.js';
import { mountFamilyLock } from '../components/family-lock.js';

const MAX_RESULTS = 30;

// 'Con Đường' → 'con duong', so parents can type without Vietnamese accents.
const simple = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/’/g, "'");

export function renderWordsHome(app) {
  const body = h('div', { class: 'movers-home bank' });
  app.append(
    h('header', { class: 'simple-header' },
      h('a', { class: 'btn btn-soft btn-icon', href: '#/', 'aria-label': 'Về trang chủ' }, '🏠'),
      h('h1', {}, '🗂️ Word Bank')),
    body);
  const cleanup = mountFamilyLock(body, {
    emptyNote: 'Chưa có kho từ nào trên trang.',
    showContent: async () => {
      const topics = await loadWordBank();
      return topics && bankContent(topics);
    },
  });
  return () => { cleanup(); stopSpeaking(); };
}

function bankContent(topics) {
  const known = loadProgress().words;
  const missed = new Set(topics.flatMap((topic) => topic.words).filter((word) => known[word.text] === false).map((word) => word.text)).size;
  const hippo = topics.flatMap((topic) => topic.words).filter((word) => word.hippo);
  const list = h('div', { class: 'bank-topics' },
    missed ? h('a', { class: 'bank-topic is-review', href: '#/words/review' },
      h('strong', {}, '🔁 Review'), h('span', {}, 'Từ cần ôn lại'), h('span', { class: 'bank-count' }, `${missed} words`)) : null,
    hippo.length ? h('a', { class: 'bank-topic is-review', href: '#/words/hippo' },
      h('strong', {}, '🏆 Hippo'), h('span', {}, 'Từ mới cho kỳ thi'),
      h('span', { class: 'bank-count' }, `⭐ ${hippo.filter((word) => known[word.text]).length} / ${hippo.length}`)) : null,
    topics.map((topic) => {
      const learnt = topic.words.filter((word) => known[word.text]).length;
      return h('a', { class: 'bank-topic', href: `#/words/${topic.key}` },
        h('strong', {}, `${topic.icon} ${topic.title}`),
        h('span', {}, topic.titleVi),
        h('span', { class: 'bank-count' }, `⭐ ${learnt} / ${topic.words.length}`));
    }));
  const results = h('div', { class: 'word-results', hidden: true });
  const input = h('input', {
    class: 'word-search', type: 'search', placeholder: '🔍 Tìm từ tiếng Anh hoặc tiếng Việt',
    'aria-label': 'Tìm từ', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', oninput: search,
  });

  function search() {
    const query = input.value.trim().toLowerCase().normalize('NFC').replace(/’/g, "'");
    list.hidden = Boolean(query);
    results.hidden = !query;
    if (query) results.replaceChildren(...findWords(topics, query));
  }

  return [input, list, results];
}

// Typed with Vietnamese accents: only meanings with those accents. Without: words first, then meanings.
function findWords(topics, typed) {
  const query = simple(typed);
  const accented = query !== typed;
  function rank({ text, meaning }) {
    const [english, vietnamese] = accented ? ['', meaning.toLowerCase()] : [simple(text), simple(meaning)];
    if (english === query || vietnamese.split(', ').includes(accented ? typed : query)) return 0;
    if (english.startsWith(query)) return 1;
    if (` ${vietnamese}`.includes(` ${accented ? typed : query}`)) return 2;
    return english.includes(query) || vietnamese.includes(accented ? typed : query) ? 3 : null;
  }
  const found = topics.flatMap((topic) => topic.words.map((word) => ({ topic, word, rank: rank(word) })))
    .filter((item) => item.rank !== null)
    .sort((one, other) => one.rank - other.rank);
  if (!found.length) return [h('p', { class: 'movers-note' }, 'Không có từ này trong kho.')];
  return found.slice(0, MAX_RESULTS).map(({ topic, word }) => h('div', { class: 'word-result' },
    speakButton(word.text, { className: 'grammar-speak' }),
    h('span', {}, h('b', {}, word.text), word.phonetic ? h('small', {}, word.phonetic) : null),
    h('span', {}, word.meaning),
    h('a', { class: 'btn btn-soft btn-small', href: `#/words/${topic.key}` }, `${topic.icon} ${topic.title}`)));
}
