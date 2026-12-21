// Topic 45 · Introducing Myself (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 45,
  title: 'Introducing Myself',
  icon: '🙋',
  sticker: '👋',
  words: [
    { emoji: '🏷️', text: 'name' },
    { emoji: '🎂', text: 'years old' },
    { emoji: '🏠', text: 'live' },
    { emoji: '🏫', text: 'school' },
    { emoji: '👨‍👩‍👧', text: 'family' },
    { emoji: '👧', text: 'little sister' },
    { emoji: '🧒', text: 'friend' },
    { emoji: '🎨', text: 'favorite color' },
    { emoji: '❤️', text: 'like' },
  ],
  sentences: [
    { before: 'I am', after: 'years old.', options: [{ emoji: '7️⃣', text: 'seven' }, { emoji: '8️⃣', text: 'eight' }] },
    {
      before: 'I live in', after: '.',
      options: [{ emoji: '🏙️', text: 'Ha Noi' }, { emoji: '🌆', text: 'Ho Chi Minh City' }, { emoji: '🏡', text: 'a house' }, { emoji: '🏢', text: 'a flat' }],
    },
    { before: 'I have a little', after: '.', options: [{ emoji: '👧', text: 'sister' }, { emoji: '🐶', text: 'dog' }, { emoji: '🐱', text: 'cat' }] },
    {
      before: 'My favorite color is', after: '.',
      options: [{ emoji: '🔴', text: 'red' }, { emoji: '🔵', text: 'blue' }, { emoji: '🟢', text: 'green' }, { emoji: '🟣', text: 'purple' }],
    },
    {
      before: 'I like', after: '.',
      options: [{ emoji: '⚽', text: 'playing football' }, { emoji: '🎨', text: 'drawing' }, { emoji: '📚', text: 'reading books' }, { emoji: '💃', text: 'dancing' }],
    },
  ],
  questions: [
    { ask: "What's your name?", answer: 'My name is …' },
    { ask: 'How old are you?', answer: "I'm … years old." },
    { ask: 'Where do you live?', answer: 'I live in …' },
    { ask: 'Do you have a brother or a sister?', answer: 'I have a little sister. Her name is …' },
    { ask: "What's your favorite color?", answer: 'My favorite color is …' },
    { ask: 'What do you like doing?', answer: 'I like … (drawing, reading books…)' },
  ],
  order: null,
  actions: null,
  myTurn: [
    'Hello! My name is ___.',
    'I am ___ years old.',
    'I live in ___.',
    'I have a little sister. Her name is ___.',
    'My favorite color is ___.',
    'I like ___.',
  ],
  tips: {
    look: 'Bài mở đầu, bé đã quen phần lớn từ ở Starters. Mục tiêu là nói trọn câu, không chỉ nói từ.',
    sentence: 'Bé hay nói "I am seven old". Nhắc bé nói đủ "years old".',
    ask: 'Câu về em gái: nhắc bé dùng "Her name is…", không phải "His name is…".',
    myTurn: 'Đây là bài giới thiệu bé sẽ dùng nhiều nhất. Có thể cho bé nói lại mỗi tuần rồi so các bản ghi âm.',
  },
};
