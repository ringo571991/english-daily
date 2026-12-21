// Topic 30 · My Favorite Sport (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 30,
  title: 'My Favorite Sport',
  icon: '⚽',
  sticker: '🥇',
  words: [
    { emoji: '⚽', text: 'football' },
    { emoji: '🏸', text: 'badminton' },
    { emoji: '🏊', text: 'swimming' },
    { emoji: '🏀', text: 'basketball' },
    { emoji: '🏓', text: 'table tennis' },
    { emoji: '🥋', text: 'karate' },
    { emoji: '🪢', text: 'skipping' },
    { emoji: '🚲', text: 'ride a bike' },
    { emoji: '🏃', text: 'running' },
    { emoji: '🛼', text: 'roller skating' },
  ],
  sentences: [
    {
      before: 'My favorite sport is', after: '.',
      options: [{ emoji: '⚽', text: 'football' }, { emoji: '🏸', text: 'badminton' }, { emoji: '🏊', text: 'swimming' }, { emoji: '🥋', text: 'karate' }],
    },
    {
      before: 'I can', after: '.',
      options: [{ emoji: '🏊', text: 'swim' }, { emoji: '🚲', text: 'ride a bike' }, { emoji: '🪢', text: 'skip' }, { emoji: '🛼', text: 'roller skate' }],
    },
    {
      before: 'I play', after: 'with my dad.',
      options: [{ emoji: '⚽', text: 'football' }, { emoji: '🏸', text: 'badminton' }, { emoji: '🏓', text: 'table tennis' }],
    },
    {
      before: 'I play sport', after: '.',
      options: [{ emoji: '🌳', text: 'in the park' }, { emoji: '🏫', text: 'at school' }, { emoji: '🏊', text: 'at the swimming pool' }],
    },
    {
      before: 'After sport, I feel', after: '.',
      options: [{ emoji: '😊', text: 'happy' }, { emoji: '😴', text: 'tired' }, { emoji: '🥵', text: 'hot' }, { emoji: '😋', text: 'hungry' }],
    },
  ],
  questions: [
    { ask: "What's your favorite sport?", answer: 'My favorite sport is …' },
    { ask: 'Can you swim?', answer: "Yes, I can. / No, I can't." },
    { ask: 'Where do you play sport?', answer: 'I play … in the park / at school.' },
    { ask: 'Who do you play with?', answer: 'I play with …' },
    { ask: 'When do you play?', answer: 'I play on Saturdays / after school.' },
    { ask: 'How do you feel after sport?', answer: 'I feel … and …' },
  ],
  orders: [
    {
      title: 'Going swimming',
      steps: [
        { emoji: '🎒', text: 'Pack my swimming bag' },
        { emoji: '🩱', text: 'Change into my swimsuit' },
        { emoji: '🚿', text: 'Have a quick shower' },
        { emoji: '🤸', text: 'Do some warm-up exercises' },
        { emoji: '🥽', text: 'Put on my goggles' },
        { emoji: '🪜', text: 'Get into the pool slowly' },
        { emoji: '🏊', text: 'Swim with my teacher' },
        { emoji: '🛁', text: 'Get out and have a shower again' },
        { emoji: '🧺', text: 'Dry myself with a towel' },
        { emoji: '👕', text: 'Put on my clothes' },
      ],
    },
  ],
  myTurn: [
    'My favorite sport is ___.',
    'I play it ___ (where) on ___ (when).',
    'I play with ___.',
    "I can ___ but I can't ___ yet.",
    'After sport, I feel ___ and ___.',
  ],
  tips: {
    look: '"skipping" là nhảy dây (Anh-Anh), Anh-Mỹ nói "jumping rope".',
    sentence: '"I can" + động từ nguyên mẫu: "I can swim", không nói "I can swimming".',
    ask: '"Can you…?" trả lời ngắn "Yes, I can / No, I can\'t". Hỏi thêm nhiều môn khác để bé luyện.',
    play: 'Nếu bé không học bơi, chọn một môn bé hay chơi và cùng bé kể các bước.',
    myTurn: '"yet" (chưa… nhưng sẽ) là từ hay gặp khi lên trình độ cao hơn: "I can\'t swim yet."',
  },
};
