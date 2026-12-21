// Topic 24 · My School Lunch (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 24,
  title: 'My School Lunch',
  icon: '🍱',
  sticker: '🍙',
  words: [
    { emoji: '🍚', text: 'rice' },
    { emoji: '🍛', text: 'fried rice' },
    { emoji: '🍗', text: 'fried chicken' },
    { emoji: '🥓', text: 'fried pork' },
    { emoji: '🍳', text: 'fried egg' },
    { emoji: '🥚', text: 'boiled egg' },
    { emoji: '🥬', text: 'boiled vegetables' },
    { emoji: '🐟', text: 'fish' },
    { emoji: '🌯', text: 'spring rolls' },
    { emoji: '🍲', text: 'soup' },
    { emoji: '🍜', text: 'noodle soup' },
    { emoji: '🍉', text: 'fruit' },
    { emoji: '🥢', text: 'chopsticks' },
    { emoji: '🥄', text: 'spoon' },
  ],
  sentences: [
    {
      before: 'For lunch, I have', after: '.',
      options: [{ emoji: '🍗', text: 'rice and fried chicken' }, { emoji: '🥓', text: 'rice and fried pork' }, { emoji: '🍛', text: 'fried rice' }, { emoji: '🍳', text: 'a fried egg' }, { emoji: '🥬', text: 'boiled vegetables' }],
    },
    {
      before: 'My favorite school lunch is', after: '.',
      options: [{ emoji: '🍗', text: 'fried chicken' }, { emoji: '🍛', text: 'fried rice' }, { emoji: '🍜', text: 'noodle soup' }, { emoji: '🌯', text: 'spring rolls' }],
    },
    {
      before: 'With my rice, I have', after: '.',
      options: [{ emoji: '🍲', text: 'some soup' }, { emoji: '🐟', text: 'some fish' }, { emoji: '🥚', text: 'a boiled egg' }, { emoji: '🥬', text: 'some boiled vegetables' }],
    },
    {
      before: 'I eat with', after: '.',
      options: [{ emoji: '🥢', text: 'chopsticks' }, { emoji: '🥄', text: 'a spoon' }],
    },
    {
      before: "I don't like", after: '.',
      options: [{ emoji: '🥦', text: 'broccoli' }, { emoji: '🧅', text: 'onions' }, { emoji: '🥕', text: 'carrots' }, { emoji: '🐟', text: 'fish' }],
    },
    {
      before: 'After lunch, I', after: '.',
      options: [{ emoji: '🪥', text: 'brush my teeth' }, { emoji: '😴', text: 'have a nap' }, { emoji: '🙌', text: 'wash my hands' }],
    },
  ],
  questions: [
    { ask: 'Where do you have lunch?', answer: 'I have lunch at school, in my classroom.' },
    { ask: 'What do you have for lunch today?', answer: 'Today I have … and …' },
    { ask: "What's your favorite school lunch?", answer: 'My favorite school lunch is …' },
    { ask: 'Do you eat vegetables?', answer: "Yes, I do. / No, I don't." },
    { ask: 'Do you like fried rice or noodle soup?', answer: 'I like …' },
    { ask: 'Who do you sit with at lunch?', answer: 'I sit with my friend …' },
    { ask: 'What do you do after lunch?', answer: 'After lunch, I … and then I have a nap.' },
  ],
  orders: [
    {
      title: 'Lunchtime at school',
      steps: [
        { emoji: '🔔', text: 'The bell rings for lunch' },
        { emoji: '🙌', text: 'Wash my hands' },
        { emoji: '🍱', text: 'Get my lunch tray' },
        { emoji: '🪑', text: 'Sit down at my table' },
        { emoji: '🗣️', text: 'Say "Enjoy your lunch!" to my friends' },
        { emoji: '🍚', text: 'Eat my rice, meat and vegetables' },
        { emoji: '🍉', text: 'Eat my fruit' },
        { emoji: '🍽️', text: 'Put my tray back' },
        { emoji: '🪥', text: 'Brush my teeth' },
        { emoji: '😴', text: 'Have a nap' },
      ],
    },
  ],
  myTurn: [
    'I have lunch at school at ___.',
    'Today I have ___ and ___.',
    'I eat with ___.',
    'My favorite school lunch is ___.',
    "I don't like ___.",
    'After lunch, I ___ and then I ___.',
  ],
  tips: {
    look: '"fried" là rán/chiên (fried egg = trứng rán, fried rice = cơm rang), "boiled" là luộc. Bữa cơm ở nhà chỉ vào từng món và hỏi bé tên tiếng Anh.',
    sentence: '"I don\'t like…" là câu phủ định. Nhắc bé không nói "I no like".',
    ask: 'Chiều đón bé về, hỏi luôn "What did you have for lunch?" để bé trả lời "I had…". Đây là quá khứ đơn, bước đệm cho Movers.',
    play: 'Hỏi bé ở trường các bước có giống trong trò không. Bé kể thêm chi tiết là rất tốt.',
  },
};
