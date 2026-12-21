// Topic 1 · My Morning Routine (Stage 1).
//
// Field guide for every topic file:
//   number, title, icon   must match the entry in topic-catalog.js
//   sticker               emoji the child earns on finishing the lesson
//   words                 Look & Say cards; also used by Match (keep 4+ words)
//   sentences             Make a Sentence: before + [picture blank] + after; options swap the blank
//                         (an option may add `hint`, e.g. '6:00', shown beside the picture);
//                         every option also becomes a Picture Talk card
//   questions             Ask & Answer: ask (parent reads) + answer (hint for the child)
//   orders                optional: procedures for Put in Order, each { title, steps: [{ emoji, text }] };
//                         list every small step, the child likes to describe each detail
//   myTurn                My Turn sentence frame; ___ marks a blank
//   tips                  optional parent tips per step: look, sentence, ask, play, myTurn
export default {
  number: 1,
  title: 'My Morning Routine',
  icon: '🌅',
  sticker: '🐓',
  words: [
    { emoji: '⏰', text: 'wake up' },
    { emoji: '🛏️', text: 'get up' },
    { emoji: '🪥', text: 'brush my teeth' },
    { emoji: '🧼', text: 'wash my face' },
    { emoji: '💇', text: 'comb my hair' },
    { emoji: '👕', text: 'get dressed' },
    { emoji: '🍳', text: 'have breakfast' },
    { emoji: '👟', text: 'put on my shoes' },
    { emoji: '🏫', text: 'go to school' },
  ],
  sentences: [
    {
      before: 'I wake up at', after: '.',
      options: [
        { emoji: '🕕', hint: '6:00', text: "six o'clock" },
        { emoji: '🕡', hint: '6:30', text: 'half past six' },
        { emoji: '🕖', hint: '7:00', text: "seven o'clock" },
      ],
    },
    {
      before: 'First, I', after: '.',
      options: [{ emoji: '🪥', text: 'brush my teeth' }, { emoji: '🧼', text: 'wash my face' }, { emoji: '💇', text: 'comb my hair' }],
    },
    {
      before: 'Then, I', after: '.',
      options: [{ emoji: '👕', text: 'get dressed' }, { emoji: '🍳', text: 'have breakfast' }, { emoji: '👟', text: 'put on my shoes' }],
    },
    {
      before: 'I have', after: 'for breakfast.',
      options: [{ emoji: '🍞', text: 'bread' }, { emoji: '🍜', text: 'noodles' }, { emoji: '🍙', text: 'sticky rice' }, { emoji: '🥚', text: 'eggs' }],
    },
    {
      before: 'I go to school by', after: '.',
      options: [{ emoji: '🚗', text: 'car' }, { emoji: '🛵', text: 'motorbike' }, { emoji: '🚌', text: 'bus' }],
    },
  ],
  questions: [
    { ask: 'What time do you wake up?', answer: 'I wake up at …' },
    { ask: 'What do you do first?', answer: 'First, I …' },
    { ask: 'What do you do next?', answer: 'Then, I …' },
    { ask: 'What do you have for breakfast?', answer: 'I have … for breakfast.' },
    { ask: 'Who do you have breakfast with?', answer: 'I have breakfast with my …' },
    { ask: 'How do you go to school?', answer: 'I go to school by …' },
  ],
  orders: [
    {
      title: 'My morning, step by step',
      steps: [
        { emoji: '⏰', text: 'Wake up and turn off the alarm' },
        { emoji: '🛏️', text: 'Get out of bed' },
        { emoji: '🚽', text: 'Go to the toilet' },
        { emoji: '🪥', text: 'Wash my face and brush my teeth' },
        { emoji: '💇', text: 'Comb my hair' },
        { emoji: '👕', text: 'Take off my pyjamas and get dressed' },
        { emoji: '🍳', text: 'Have breakfast' },
        { emoji: '👟', text: 'Put on my shoes' },
        { emoji: '🏫', text: 'Go to school' },
      ],
    },
  ],
  myTurn: [
    'I wake up at ___.',
    'First, I ___.',
    'Then, I ___.',
    'After that, I ___.',
    'I go to school at ___.',
  ],
  tips: {
    look: 'Bé hay quên "my": "brush teeth" → "brush my teeth".',
    sentence: 'Bé hay quên "at" trước giờ: "I wake up at six o\'clock".',
    ask: 'Hỏi đúng buổi sáng thật của bé hôm nay, để bé nói về chính mình.',
    play: 'Put in Order: xếp xong, cho bé kể lại bằng "First… Then… After that…".',
    myTurn: 'Nối các việc bằng First → Then → After that là bước đệm cho kể chuyện ở Movers.',
  },
};
