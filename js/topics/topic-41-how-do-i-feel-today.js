// Topic 41 · How Do I Feel Today? (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 41,
  title: 'How Do I Feel Today?',
  icon: '😊',
  sticker: '🌈',
  words: [
    { emoji: '😊', text: 'happy' },
    { emoji: '😢', text: 'sad' },
    { emoji: '😠', text: 'angry' },
    { emoji: '😴', text: 'tired' },
    { emoji: '😨', text: 'scared' },
    { emoji: '😲', text: 'surprised' },
    { emoji: '🤩', text: 'excited' },
    { emoji: '😋', text: 'hungry' },
    { emoji: '🥤', text: 'thirsty' },
    { emoji: '😐', text: 'bored' },
  ],
  sentences: [
    {
      before: 'I feel', after: 'today.',
      options: [{ emoji: '😊', text: 'happy' }, { emoji: '😴', text: 'tired' }, { emoji: '🤩', text: 'excited' }, { emoji: '😋', text: 'hungry' }],
    },
    {
      before: 'My sister is', after: '.',
      options: [{ emoji: '😢', text: 'sad' }, { emoji: '😴', text: 'tired' }, { emoji: '😊', text: 'happy' }, { emoji: '😠', text: 'angry' }],
    },
    {
      before: 'I am hungry. I want to eat', after: '.',
      options: [{ emoji: '🍚', text: 'rice' }, { emoji: '🍜', text: 'noodles' }, { emoji: '🍞', text: 'bread' }, { emoji: '🍌', text: 'a banana' }],
    },
    {
      before: 'When I am sad, I', after: '.',
      options: [{ emoji: '🤗', text: 'hug my mom' }, { emoji: '🎨', text: 'draw a picture' }, { emoji: '🧸', text: 'play with my teddy' }, { emoji: '🎵', text: 'listen to music' }],
    },
  ],
  questions: [
    { ask: 'How do you feel today?', answer: 'I feel … today.' },
    { ask: 'Are you hungry?', answer: "Yes, I am. / No, I'm not." },
    { ask: 'Are you tired?', answer: "Yes, I am. / No, I'm not." },
    { ask: 'How does your sister feel?', answer: 'She is … (happy, sad, tired…)' },
    { ask: 'What do you do when you are sad?', answer: 'When I am sad, I …' },
    { ask: 'When are you happy?', answer: "I'm happy when I … (play with my friends)" },
  ],
  order: null,
  myTurn: [
    'Today I feel ___.',
    'I feel ___ because ___.',
    'When I am sad, I ___.',
    'When I am happy, I ___.',
    'My sister is ___ today.',
  ],
  tips: {
    look: 'Cho bé làm nét mặt theo từng từ. Vừa nói vừa diễn sẽ nhớ lâu hơn.',
    sentence: 'Bé hay nói "I am feel happy". Đúng là "I feel happy" hoặc "I am happy".',
    ask: 'Câu trả lời ngắn "Yes, I am" chưa đủ: khuyến khích bé nói thêm một câu nữa.',
    myTurn: '"because" là kiến thức Movers. Bé chưa nói được thì bỏ qua câu đó.',
  },
};
