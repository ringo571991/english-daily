// Topic 28 · Playing with Toys (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 28,
  title: 'Playing with Toys',
  icon: '🧸',
  sticker: '🪀',
  words: [
    { emoji: '🧸', text: 'teddy bear' },
    { emoji: '🪆', text: 'doll' },
    { emoji: '🚗', text: 'toy car' },
    { emoji: '🧱', text: 'blocks' },
    { emoji: '🧩', text: 'puzzle' },
    { emoji: '⚽', text: 'ball' },
    { emoji: '🪁', text: 'kite' },
    { emoji: '🤖', text: 'robot' },
    { emoji: '🎲', text: 'board game' },
    { emoji: '📦', text: 'toy box' },
  ],
  sentences: [
    {
      before: 'My favorite toy is my', after: '.',
      options: [{ emoji: '🧸', text: 'teddy bear' }, { emoji: '🤖', text: 'robot' }, { emoji: '🚗', text: 'toy car' }, { emoji: '🪆', text: 'doll' }],
    },
    {
      before: 'I like playing with', after: '.',
      options: [{ emoji: '🧱', text: 'blocks' }, { emoji: '🧩', text: 'puzzles' }, { emoji: '⚽', text: 'my ball' }, { emoji: '🪁', text: 'my kite' }],
    },
    {
      before: 'With blocks, I make', after: '.',
      options: [{ emoji: '🏰', text: 'a castle' }, { emoji: '🏠', text: 'a house' }, { emoji: '🚀', text: 'a rocket' }, { emoji: '🗼', text: 'a tall tower' }],
    },
    {
      before: 'I play with my toys', after: '.',
      options: [{ emoji: '🛏️', text: 'in my bedroom' }, { emoji: '🛋️', text: 'in the living room' }, { emoji: '🌳', text: 'in the garden' }],
    },
    {
      before: 'I play with', after: '.',
      options: [{ emoji: '👧', text: 'my little sister' }, { emoji: '🧒', text: 'my friend' }, { emoji: '👨', text: 'my dad' }],
    },
  ],
  questions: [
    { ask: "What's your favorite toy?", answer: 'My favorite toy is my …' },
    { ask: 'What color is it?', answer: "It's … and …" },
    { ask: 'Is it big or small?', answer: "It's …" },
    { ask: 'Where do you keep your toys?', answer: 'I keep them in my toy box.' },
    { ask: 'Who do you play with?', answer: 'I play with …' },
    { ask: 'Do you share your toys?', answer: 'Yes, I share my toys with my little sister.' },
  ],
  orders: [{
    title: 'Building a block tower',
    steps: [
      { emoji: '📦', text: 'Open the toy box' },
      { emoji: '🧱', text: 'Take out the blocks' },
      { emoji: '🟥', text: 'Put a big block on the floor' },
      { emoji: '🟦', text: 'Put another block on top' },
      { emoji: '🗼', text: 'Make a tall tower' },
      { emoji: '😲', text: 'The tower falls down!' },
      { emoji: '🔁', text: 'Build it again' },
      { emoji: '🧹', text: 'Pick up all the blocks' },
      { emoji: '📦', text: 'Put the blocks back in the box' },
      { emoji: '🗄️', text: 'Put the box on the shelf' },
    ],
  }],
  myTurn: [
    'My favorite toy is my ___.',
    'It is ___ and it is ___ (big / small).',
    'I play with it in ___.',
    'I play with ___.',
    'With my toys, I make ___.',
    'After playing, I put my toys ___.',
  ],
  tips: {
    look: 'Mang đồ chơi thật của bé ra, bé vừa chơi vừa nói tên.',
    sentence: '"I like playing…" dùng động từ thêm -ing sau "like". Đây là mẫu câu có trong Movers.',
    ask: 'Hỏi thêm chi tiết: màu, to hay nhỏ, mấy cái. Bé thích kể chi tiết nên cứ để bé nói.',
    play: 'Sau trò chơi, cho bé xếp tháp thật và kể từng bước bằng tiếng Anh.',
  },
};
