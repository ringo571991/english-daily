// Topic 3 · My Personal Hygiene (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 3,
  title: 'My Personal Hygiene',
  icon: '🧼',
  sticker: '🫧',
  words: [
    { emoji: '🧼', text: 'soap' },
    { emoji: '🙌', text: 'wash my hands' },
    { emoji: '🚿', text: 'have a shower' },
    { emoji: '🪥', text: 'toothbrush' },
    { emoji: '🦷', text: 'teeth' },
    { emoji: '🧴', text: 'shampoo' },
    { emoji: '💅', text: 'cut my nails' },
    { emoji: '✨', text: 'clean' },
    { emoji: '🦠', text: 'dirty' },
  ],
  sentences: [
    {
      before: 'I wash my hands', after: '.',
      options: [{ emoji: '🍽️', text: 'before I eat' }, { emoji: '🚽', text: 'after I use the toilet' }, { emoji: '🏠', text: 'when I come home' }, { emoji: '⚽', text: 'after I play' }],
    },
    {
      before: 'I brush my teeth', after: '.',
      options: [{ emoji: '🌅', text: 'in the morning' }, { emoji: '🌙', text: 'in the evening' }, { emoji: '✌️', text: 'two times a day' }],
    },
    {
      before: 'I have a shower', after: '.',
      options: [{ emoji: '🌙', text: 'every evening' }, { emoji: '🏃', text: 'after sport' }, { emoji: '☀️', text: 'every morning' }],
    },
    { before: 'My hands are', after: '.', options: [{ emoji: '✨', text: 'clean' }, { emoji: '🦠', text: 'dirty' }] },
  ],
  questions: [
    { ask: 'When do you wash your hands?', answer: 'I wash my hands before I eat / after I play.' },
    { ask: 'How many times a day do you brush your teeth?', answer: 'I brush my teeth two times a day.' },
    { ask: 'When do you have a shower?', answer: 'I have a shower every …' },
    { ask: 'Are your hands clean now?', answer: "Yes, they are. / No, they aren't." },
    { ask: 'What do you need to wash your hands?', answer: 'I need soap and water.' },
    { ask: 'What do you use to wash your hair?', answer: 'I use shampoo.' },
  ],
  order: [
    { emoji: '🚰', text: 'turn on the water' },
    { emoji: '💧', text: 'wet my hands' },
    { emoji: '🧼', text: 'use soap' },
    { emoji: '👐', text: 'rub my hands' },
    { emoji: '💦', text: 'rinse my hands' },
    { emoji: '🧻', text: 'dry my hands' },
  ],
  myTurn: [
    'I wash my hands before ___.',
    'I wash my hands after ___.',
    'I brush my teeth ___ a day.',
    'I have a shower ___.',
    'I am clean and healthy!',
  ],
  tips: {
    look: 'Có thể mang xà phòng, bàn chải thật ra cho bé cầm và nói.',
    sentence: '"have a shower" (Anh-Anh) và "take a shower" (Anh-Mỹ) đều đúng.',
    ask: '"two times a day" hay "twice a day" đều được. Bé lớp 2 nói "two times" là ổn.',
    play: 'Put in Order ở bài này là 6 bước rửa tay. Xếp xong cho bé vừa nói vừa rửa tay thật.',
  },
};
