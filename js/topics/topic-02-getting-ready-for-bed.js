// Topic 2 · Getting Ready for Bed (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 2,
  title: 'Getting Ready for Bed',
  icon: '🛏️',
  sticker: '🌙',
  words: [
    { emoji: '🛁', text: 'have a bath' },
    { emoji: '👚', text: 'pyjamas' },
    { emoji: '🪥', text: 'brush my teeth' },
    { emoji: '📖', text: 'read a story' },
    { emoji: '🧸', text: 'teddy bear' },
    { emoji: '🛏️', text: 'bed' },
    { emoji: '💡', text: 'turn off the light' },
    { emoji: '🌙', text: 'good night' },
    { emoji: '😴', text: 'sleep' },
    { emoji: '💭', text: 'dream' },
  ],
  sentences: [
    {
      before: 'I go to bed at', after: '.',
      options: [{ emoji: '🕘', hint: '9:00', text: "nine o'clock" }, { emoji: '🕤', hint: '9:30', text: 'half past nine' }, { emoji: '🕗', hint: '8:00', text: "eight o'clock" }],
    },
    {
      before: 'Before bed, I', after: '.',
      options: [{ emoji: '🛁', text: 'have a bath' }, { emoji: '🪥', text: 'brush my teeth' }, { emoji: '🎒', text: 'pack my school bag' }, { emoji: '🧸', text: 'tidy up my toys' }],
    },
    {
      before: 'My mom reads me', after: '.',
      options: [{ emoji: '📖', text: 'a story' }, { emoji: '🧚', text: 'a fairy tale' }, { emoji: '🦁', text: 'a book about animals' }],
    },
    {
      before: 'I sleep with my', after: '.',
      options: [{ emoji: '🧸', text: 'teddy bear' }, { emoji: '🐰', text: 'toy rabbit' }, { emoji: '🦄', text: 'toy unicorn' }],
    },
    {
      before: 'I say good night to', after: '.',
      options: [{ emoji: '👩', text: 'my mom' }, { emoji: '👨', text: 'my dad' }, { emoji: '👧', text: 'my little sister' }],
    },
  ],
  questions: [
    { ask: 'What time do you go to bed?', answer: 'I go to bed at …' },
    { ask: 'What do you do before bed?', answer: 'Before bed, I … and …' },
    { ask: 'Do you read a story at night?', answer: "Yes, I do. / No, I don't." },
    { ask: 'Who reads you a story?', answer: 'My … reads me a story.' },
    { ask: 'What do you sleep with?', answer: 'I sleep with my …' },
    { ask: 'What do you say before you sleep?', answer: 'I say "Good night, Mom!"' },
  ],
  orders: [
    {
      title: 'My bedtime routine',
      steps: [
        { emoji: '🧸', text: 'Tidy up my toys and pack my bag' },
        { emoji: '🛁', text: 'Have a bath' },
        { emoji: '👚', text: 'Put on my pyjamas' },
        { emoji: '🪥', text: 'Brush my teeth and go to the toilet' },
        { emoji: '🛏️', text: 'Get into bed' },
        { emoji: '📖', text: 'Read a story with Mom' },
        { emoji: '🌙', text: 'Say good night' },
        { emoji: '💡', text: 'Turn off the light' },
        { emoji: '😴', text: 'Close my eyes and go to sleep' },
      ],
    },
  ],
  myTurn: [
    'I go to bed at ___.',
    'Before bed, I tidy up my ___ and pack my ___.',
    'Then, I have a bath and put on my pyjamas.',
    'Next, I brush my teeth and go to the toilet.',
    'In bed, my ___ reads me ___.',
    'I sleep with my ___. Good night!',
  ],
  tips: {
    look: 'Học bài này buổi tối, ngay trước giờ đi ngủ, là hợp nhất.',
    sentence: '"pyjamas" là cách viết Anh-Anh, Anh-Mỹ viết "pajamas". Cả hai đọc giống nhau.',
    ask: 'Hỏi lại các câu này vài tối liên tiếp lúc bé lên giường, không cần mở iPad.',
    play: 'Tối nay cho bé tự kể từng bước trong lúc làm thật, bố mẹ chỉ nhắc khi bé quên.',
  },
};
