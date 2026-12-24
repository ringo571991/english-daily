// Grammar bank: every grammar point of the Movers book, grouped, plus the points only the Hippo contest asks for.
// The last slide of a lesson is its summary. `units` are the Movers units that practise the point (none for Hippo).
import { LESSONS } from '../units/lessons/lessons-by-unit.js';
import { ADVERBS_LESSON, ADVERBS_GAME } from '../units/lessons/adverbs-lesson.js';
import { CAN_AND_COULD_LESSON, CAN_AND_COULD_GAME } from '../units/lessons/can-and-could-lesson.js';
import { MUST_AND_HAVE_TO_LESSON, MUST_AND_HAVE_TO_GAME } from '../units/lessons/must-and-have-to-lesson.js';
import { LIKE_WANT_LESSON, LIKE_WANT_GAME } from '../units/lessons/like-want-would-like-lesson.js';
import { SOME_ANY_LESSON, SOME_ANY_GAME } from '../units/lessons/some-any-many-much-lesson.js';
import { THIS_AND_THESE_LESSON, THIS_AND_THESE_GAME } from '../units/lessons/this-and-these-lesson.js';
import { MY_AND_MINE_LESSON, MY_AND_MINE_GAME } from '../units/lessons/my-and-mine-lesson.js';
import { QUESTION_WORDS_LESSON, QUESTION_WORDS_GAME } from '../units/lessons/question-words-lesson.js';
import { WHO_WHICH_WHERE_LESSON, WHO_WHICH_WHERE_GAME } from '../units/lessons/who-which-where-lesson.js';
import { BECAUSE_BUT_LESSON, BECAUSE_BUT_GAME } from '../units/lessons/because-but-so-lesson.js';
import { PLACE_LESSON, PLACE_GAME } from '../units/lessons/place-prepositions-lesson.js';
import { TIME_LESSON, TIME_GAME } from '../units/lessons/time-prepositions-lesson.js';
import { SUGGESTIONS_LESSON, SUGGESTIONS_GAME } from '../units/lessons/suggestions-lesson.js';
import { WILL_LESSON, WILL_GAME } from '../units/lessons/will-and-going-to-lesson.js';
import { SHOULD_LESSON, SHOULD_GAME } from '../units/lessons/should-and-need-to-lesson.js';
import { IF_LESSON, IF_GAME } from '../units/lessons/if-and-when-lesson.js';
import { LEARN_TO_LESSON, LEARN_TO_GAME } from '../units/lessons/learn-to-and-good-at-lesson.js';
import { BORED_LESSON, BORED_GAME } from '../units/lessons/bored-and-boring-lesson.js';

const t = (key, title, about, units, slides, game) => ({ key, title, about, units, slides, game });
const fromUnit = (key, title, about, units) => t(key, title, about, units, LESSONS[units[0]].slides, LESSONS[units[0]].game);

export const GRAMMAR_GROUPS = [
  {
    icon: '🌞', title: 'Hiện tại',
    topics: [
      fromUnit('be-and-ing', 'am / is / are + -ing', 'Việc đang làm', [1]),
      fromUnit('have-got', 'have got / has got', 'Nói mình có gì', [4]),
      fromUnit('present-simple', 'eat / eats · don’t / doesn’t', 'Việc thường làm', [11, 50]),
      fromUnit('every-day-or-now', 'every day / now', 'Thường làm hay đang làm?', [13, 47]),
      fromUnit('how-often', 'always … never', 'Có hay làm không?', [28, 39]),
    ],
  },
  {
    icon: '🕰️', title: 'Quá khứ',
    topics: [
      fromUnit('was-and-were', 'was / were', 'Hôm qua thế nào? Từ không đếm được', [12, 38, 41]),
      fromUnit('past-simple', '-ed · didn’t · did', 'Kể chuyện đã qua', [15, 16, 33, 34, 35, 45]),
      { key: 'irregular-verbs', title: 'go → went', about: 'Bảng động từ bất quy tắc', units: [20, 35, 45, 50], isVerbTable: true },
    ],
  },
  {
    icon: '📏', title: 'So sánh, miêu tả',
    topics: [
      fromUnit('comparative', 'taller than', 'So sánh hơn', [6, 22, 42]),
      fromUnit('superlative', 'the tallest', 'So sánh nhất', [8, 10, 42]),
      t('adverbs', 'slow → slowly', 'Làm như thế nào?', [22, 29], ADVERBS_LESSON, ADVERBS_GAME),
    ],
  },
  {
    icon: '💪', title: 'Có thể, phải, muốn',
    topics: [
      t('can-and-could', 'can / could', 'Biết làm, làm được', [2, 36], CAN_AND_COULD_LESSON, CAN_AND_COULD_GAME),
      t('must-and-have-to', 'must / have to', 'Phải làm, không được làm', [37], MUST_AND_HAVE_TO_LESSON, MUST_AND_HAVE_TO_GAME),
      t('like-want', 'like · want to · ’d like to', 'Thích và muốn', [48], LIKE_WANT_LESSON, LIKE_WANT_GAME),
      t('suggestions', 'Let’s · Shall we · Could you', 'Rủ, mời, nhờ', [49], SUGGESTIONS_LESSON, SUGGESTIONS_GAME),
    ],
  },
  {
    icon: '📦', title: 'Người và đồ vật',
    topics: [
      t('some-any', 'some / any · how many / how much', 'Bao nhiêu?', [32], SOME_ANY_LESSON, SOME_ANY_GAME),
      t('this-and-these', 'this / that / these / those', 'Cái này, cái kia', [27], THIS_AND_THESE_LESSON, THIS_AND_THESE_GAME),
      t('my-and-mine', '’s · my / mine · me', 'Của ai?', [9, 17], MY_AND_MINE_LESSON, MY_AND_MINE_GAME),
    ],
  },
  {
    icon: '❓', title: 'Câu hỏi, nối câu',
    topics: [
      t('question-words', 'Who? What? Where? How?', 'Từ để hỏi', [3, 7, 14, 19, 28, 30, 43], QUESTION_WORDS_LESSON, QUESTION_WORDS_GAME),
      t('who-which-where', 'the man who …', 'Nói rõ ai, cái nào, ở đâu', [18], WHO_WHICH_WHERE_LESSON, WHO_WHICH_WHERE_GAME),
      t('because-but', 'because · but · so · to', 'Nối hai ý', [21, 24, 25, 31, 44], BECAUSE_BUT_LESSON, BECAUSE_BUT_GAME),
    ],
  },
  {
    icon: '🧭', title: 'Ở đâu, khi nào',
    topics: [
      t('place', 'in / on / under / next to', 'Giới từ chỉ nơi chốn', [25, 26], PLACE_LESSON, PLACE_GAME),
      t('time', 'at / on / in', 'Giới từ chỉ thời gian', [28, 39], TIME_LESSON, TIME_GAME),
    ],
  },
  {
    icon: '🏆', title: 'Thêm cho kỳ thi Hippo',
    topics: [
      t('learn-to', 'learn to · how to · good at', 'Học làm gì, giỏi việc gì', [], LEARN_TO_LESSON, LEARN_TO_GAME),
      t('should-need-to', 'should · need to', 'Nên làm, cần làm', [], SHOULD_LESSON, SHOULD_GAME),
      t('bored-and-boring', 'bored / boring', 'Mình thấy chán hay phim chán?', [], BORED_LESSON, BORED_GAME),
      t('will-and-going-to', 'will · be going to', 'Sẽ làm, định làm', [], WILL_LESSON, WILL_GAME),
      t('if', 'if · when', 'Nếu … thì …', [], IF_LESSON, IF_GAME),
    ],
  },
];

export const GRAMMAR_TOPICS = GRAMMAR_GROUPS.flatMap((group) => group.topics);

// How much a point matters for the national round of Hippo: two stars, or one for those that can wait.
const CAN_WAIT = new Set(['how-often', 'adverbs', 'suggestions', 'who-which-where',
  'learn-to', 'should-need-to', 'bored-and-boring', 'will-and-going-to', 'if']);
export const importance = (key) => (CAN_WAIT.has(key) ? 1 : 2);
