// Quizzes of the two banks, made from their lists: 10 questions, what the child does not know yet first.
import { shuffle } from '../dom-helpers.js';
import { IRREGULAR_VERBS } from './irregular-verbs.js';

const QUESTIONS = 10;
const WRONG_OPTIONS = 3;

// Words a child cannot tell apart from the Vietnamese meaning: never offered together.
const SAME_MEANING = [
  ['afraid', 'frightened'], ['must', 'have to'], ['want', 'would like'], ['small', 'little'], ['fast', 'quick'],
  ['in', 'inside'], ['beautiful', 'pretty', 'nice'], ['father', 'dad'], ['mother', 'mum'], ['children', 'kid'],
  ['football', 'soccer'], ['rubber', 'eraser'], ['grey', 'gray'], ['lorry', 'truck'], ['ill', 'sick'],
  ['message', 'text'], ['class', 'classroom', 'lesson'], ['put on', 'wear', 'get dressed'], ['take off', 'get undressed'],
  ['drawing', 'painting', 'draw', 'paint'], ['Come on!', 'Quick!'], ['find', 'look for'],
  ['grandma', 'grandmother'], ['grandad', 'grandfather'], ['aunt', 'auntie'], ['pupil', 'student'], ['footballer', 'player'],
  ['chips', 'fries'], ['somebody', 'someone'], ['near', 'nearby', 'close to', 'next to'], ['kind of', 'type of'],
  ['between', 'in the middle'], ['really', 'very'], ['usually', 'often'], ['stick', 'branch'], ['big', 'large', 'huge'],
  ['wonderful', 'fantastic', 'perfect', 'enjoyable', 'interesting', 'exciting', 'good', 'nice'],
  ['wake up', 'get up'], ['sleep', 'fall asleep', 'asleep'], ['grow', 'grow up'], ['yard', 'garden'],
  ['fine', 'fit', 'healthy', 'strong'], ['room', 'living room', 'bedroom'], ['sad', 'unhappy'], ['card', 'invitation'],
  ['lesson', 'subject'], ['hot', 'warm'], ['same', 'similar'], ['keep', 'hold'], ['wardrobe', 'cupboard'],
  // these only meet in the review and Hippo quizzes, which mix topics
  ['right', 'correct', 'tick'], ['pool', 'swimming pool'], ['swim', 'swimming'], ['run', 'running'],
  ['dance', 'dancing'], ['sail', 'sailing'], ['people', 'everyone'], ['cook', 'cooking'],
  ['beach', 'seaside'], ['inside', 'indoor'], ['canteen', 'restaurant'], ['hear', 'listen'],
  ['picture', 'painting'], ['again', 'repeat'],
];
const alike = (a, b) => SAME_MEANING.some((group) => group.includes(a) && group.includes(b));

// `known` is progress.words: { [word]: true | false }, false = missed last time.
export function wordQuiz(words, others, known, hasPicture) {
  const order = (word) => ({ false: 0, undefined: 1, true: 2 })[known[word.text]];
  return shuffle(words).sort((a, b) => order(a) - order(b)).slice(0, QUESTIONS).map((word) => {
    const wrong = shuffle(others.filter((other) => other.text !== word.text && other.meaning !== word.meaning && !alike(other.text, word.text)));
    const options = [...new Set(wrong.map((other) => other.text))].slice(0, WRONG_OPTIONS);
    const picture = hasPicture(word) ? word.text : null;
    return {
      ask: !picture && word.emoji ? `${word.emoji} ${word.meaning}` : word.meaning,
      options: [word.text, ...options], answer: word.text, picture,
    };
  });
}

export function verbQuiz() {
  const verbs = IRREGULAR_VERBS.filter(([verb]) => verb !== 'be');
  return shuffle(verbs).slice(0, QUESTIONS).map(([verb, past, , sound]) => {
    const [first, rest = ''] = verb.split(/(?= )/);
    const regular = `${first}${first.endsWith('e') ? 'd' : 'ed'}${rest}`;
    const [, other] = shuffle(verbs).find((item) => item[1] !== past);
    return { ask: `${verb} → ___`, options: [past, regular, other], answer: past, sound: sound && `${verb}, ${sound}` };
  });
}
