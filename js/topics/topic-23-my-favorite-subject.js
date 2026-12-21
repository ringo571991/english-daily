// Topic 23 · My Favorite Subject (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 23,
  title: 'My Favorite Subject',
  icon: '📚',
  sticker: '🏅',
  words: [
    { emoji: '🔢', text: 'Maths' },
    { emoji: '🔤', text: 'English' },
    { emoji: '📖', text: 'Vietnamese' },
    { emoji: '🎨', text: 'Art' },
    { emoji: '🎵', text: 'Music' },
    { emoji: '⚽', text: 'PE' },
    { emoji: '🔬', text: 'Science' },
    { emoji: '💻', text: 'IT' },
    { emoji: '👩‍🏫', text: 'teacher' },
    { emoji: '🏫', text: 'classroom' },
  ],
  sentences: [
    {
      before: 'My favorite subject is', after: '.',
      options: [{ emoji: '🔢', text: 'Maths' }, { emoji: '🔤', text: 'English' }, { emoji: '🎨', text: 'Art' }, { emoji: '🎵', text: 'Music' }, { emoji: '⚽', text: 'PE' }],
    },
    {
      before: 'I have English on', after: '.',
      options: [{ emoji: '📅', hint: 'Mon', text: 'Monday' }, { emoji: '📅', hint: 'Wed', text: 'Wednesday' }, { emoji: '📅', hint: 'Fri', text: 'Friday' }],
    },
    {
      before: 'In Maths, I', after: '.',
      options: [{ emoji: '➕', text: 'add numbers' }, { emoji: '➖', text: 'take away' }, { emoji: '💯', text: 'count to one hundred' }],
    },
    {
      before: 'In Art, I', after: '.',
      options: [{ emoji: '🖍️', text: 'draw pictures' }, { emoji: '🎨', text: 'paint' }, { emoji: '✂️', text: 'cut and stick paper' }],
    },
    {
      before: 'In Music, I', after: '.',
      options: [{ emoji: '🎤', text: 'sing songs' }, { emoji: '🥁', text: 'play the drum' }, { emoji: '💃', text: 'dance' }],
    },
    {
      before: 'My teacher is very', after: '.',
      options: [{ emoji: '😊', text: 'kind' }, { emoji: '😄', text: 'funny' }, { emoji: '🌟', text: 'nice' }],
    },
  ],
  questions: [
    { ask: "What's your favorite subject?", answer: 'My favorite subject is …' },
    { ask: 'Why do you like it?', answer: 'Because it is fun. / Because I like …ing.' },
    { ask: 'When do you have English?', answer: 'I have English on …' },
    { ask: 'What do you do in Art?', answer: 'In Art, I …' },
    { ask: "What's your teacher's name?", answer: "My teacher's name is …" },
    { ask: "Which subject don't you like?", answer: "I don't like … very much." },
  ],
  orders: [
    {
      title: 'My English lesson',
      steps: [
        { emoji: '🔔', text: 'The bell rings' },
        { emoji: '🧍', text: 'We stand up and say "Good morning, teacher!"' },
        { emoji: '🪑', text: 'We sit down' },
        { emoji: '📖', text: 'I open my book' },
        { emoji: '👂', text: 'I listen to my teacher' },
        { emoji: '🙋', text: 'I put up my hand' },
        { emoji: '🗣️', text: 'I answer the question' },
        { emoji: '📓', text: 'I write in my notebook' },
        { emoji: '🔕', text: 'The bell rings again' },
        { emoji: '👋', text: 'We say "Goodbye, teacher!"' },
      ],
    },
  ],
  myTurn: [
    'My favorite subject is ___.',
    'I have it on ___.',
    "My teacher's name is ___. She is very ___.",
    'In this lesson, I ___ and I ___.',
    'I like it because ___.',
    "I don't like ___ very much.",
  ],
  tips: {
    look: 'Tên ngôn ngữ (English, Vietnamese) luôn viết hoa. Các môn khác (Maths, Art) sách thiếu nhi thường viết hoa, người lớn hay viết thường.',
    sentence: 'Thứ trong tuần cũng viết hoa và đi với "on": "on Monday".',
    ask: '"Why…?" trả lời bằng "Because…". Bé nói được một lý do là tốt rồi.',
    play: 'Hỏi bé tiết tiếng Anh ở lớp có giống các bước trong trò không, rồi để bé kể khác chỗ nào.',
    myTurn: 'Nếu giáo viên là nam, đổi "She" thành "He".',
  },
};
