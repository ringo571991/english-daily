// Topic 50 · Make Up My Own Story (Stage 3). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 50,
  title: 'Make Up My Own Story',
  icon: '📝',
  sticker: '📚',
  words: [
    { emoji: '📖', text: 'once upon a time' },
    { emoji: '👧', text: 'little girl' },
    { emoji: '👸', text: 'princess' },
    { emoji: '🐉', text: 'dragon' },
    { emoji: '🧙‍♀️', text: 'witch' },
    { emoji: '🧚', text: 'fairy' },
    { emoji: '🐰', text: 'rabbit' },
    { emoji: '🦉', text: 'owl' },
    { emoji: '🌲', text: 'forest' },
    { emoji: '🏰', text: 'castle' },
    { emoji: '🏝️', text: 'island' },
    { emoji: '🪄', text: 'magic wand' },
    { emoji: '💎', text: 'treasure' },
    { emoji: '🌈', text: 'happy ending' },
  ],
  sentences: [
    {
      before: 'Once upon a time, there was', after: '.',
      options: [{ emoji: '👧', text: 'a little girl' }, { emoji: '👸', text: 'a kind princess' }, { emoji: '🐰', text: 'a clever rabbit' }, { emoji: '🐉', text: 'a friendly dragon' }, { emoji: '🧚', text: 'a tiny fairy' }],
    },
    {
      before: 'She lived in', after: '.',
      options: [{ emoji: '🏰', text: 'a big castle' }, { emoji: '🌲', text: 'a dark forest' }, { emoji: '🏝️', text: 'a small island' }, { emoji: '🏡', text: 'a little house' }],
    },
    {
      before: 'One day, she', after: '.',
      options: [{ emoji: '😢', text: 'got lost in the forest' }, { emoji: '🧙‍♀️', text: 'met a bad witch' }, { emoji: '🪄', text: 'lost her magic wand' }, { emoji: '🐶', text: 'found a lost puppy' }, { emoji: '🗺️', text: 'found a treasure map' }],
    },
    {
      before: 'Then, she', after: '.',
      options: [{ emoji: '🦉', text: 'asked an owl for help' }, { emoji: '🏃‍♀️', text: 'ran very fast' }, { emoji: '✨', text: 'used her magic' }, { emoji: '👫', text: 'called her friends' }, { emoji: '🏞️', text: 'followed the river' }],
    },
    {
      before: 'In the end, she', after: '.',
      options: [{ emoji: '🏠', text: 'went home happily' }, { emoji: '💎', text: 'found the treasure' }, { emoji: '🤝', text: 'made a new friend' }, { emoji: '🎉', text: 'had a big party' }],
    },
    {
      before: 'It was a', after: 'story.',
      options: [{ emoji: '😂', text: 'funny' }, { emoji: '😱', text: 'scary' }, { emoji: '🪄', text: 'magical' }, { emoji: '😊', text: 'happy' }],
    },
  ],
  questions: [
    { ask: 'Who is in your story?', answer: 'Once upon a time, there was …' },
    { ask: 'Where did she live?', answer: 'She lived in …' },
    { ask: 'What happened one day?', answer: 'One day, she …' },
    { ask: 'What did she do then?', answer: 'Then, she …' },
    { ask: 'How did the story end?', answer: 'In the end, she …' },
    { ask: 'What is the name of your story?', answer: 'My story is called "…"' },
  ],
  orders: [
    {
      title: 'Story: Lan and the lost puppy',
      steps: [
        { emoji: '📖', text: 'Once upon a time, there was a little girl called Lan' },
        { emoji: '🏡', text: 'She lived in a small house near a forest' },
        { emoji: '🐶', text: 'One day, she found a lost puppy in her garden' },
        { emoji: '😢', text: 'The puppy was hungry and sad' },
        { emoji: '🍖', text: 'Lan gave the puppy some food' },
        { emoji: '🌲', text: 'Then they walked into the forest to find its home' },
        { emoji: '🦉', text: 'An owl showed them the way' },
        { emoji: '🐕', text: "They found the puppy's mother at last" },
        { emoji: '🌈', text: 'In the end, everyone was happy' },
      ],
    },
  ],
  myTurn: [
    'Once upon a time, there was ___.',
    'She lived in ___.',
    'One day, she ___.',
    'Then, she ___.',
    'After that, ___.',
    'In the end, ___.',
  ],
  tips: {
    look: 'Bốn cụm mở đầu cho mọi câu chuyện: Once upon a time (ngày xửa ngày xưa), One day (một hôm), Then (sau đó), In the end (cuối cùng).',
    sentence: 'Mỗi câu là một phần truyện: nhân vật, nơi ở, chuyện xảy ra, cách giải quyết, kết thúc. Bé ghép các lựa chọn là có ngay một truyện.',
    ask: 'Kể chuyện dùng quá khứ: live → lived, find → found, go → went. Bé nói nhầm thì bố mẹ nhắc lại câu đúng là được.',
    play: 'Xếp truyện xong, cho bé đổi nhân vật (ví dụ đổi chú cún thành chú mèo) và kể lại.',
    myTurn: 'Bé kể, bố mẹ viết lại vào vở và cho bé vẽ tranh minh họa. Lâu dần thành cuốn truyện của riêng bé.',
  },
};
