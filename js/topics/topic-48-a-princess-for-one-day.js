// Topic 48 · A Princess for One Day (Stage 3). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 48,
  title: 'A Princess for One Day',
  icon: '👑',
  sticker: '👸',
  words: [
    { emoji: '👸', text: 'princess' },
    { emoji: '🤴', text: 'prince' },
    { emoji: '👑', text: 'crown' },
    { emoji: '🏰', text: 'castle' },
    { emoji: '👗', text: 'long dress' },
    { emoji: '👠', text: 'glass shoes' },
    { emoji: '💍', text: 'ring' },
    { emoji: '🐴', text: 'white horse' },
    { emoji: '🦄', text: 'unicorn' },
    { emoji: '🐉', text: 'dragon' },
    { emoji: '🧚', text: 'fairy' },
    { emoji: '🪄', text: 'magic wand' },
    { emoji: '💃', text: 'dance at the ball' },
    { emoji: '🤝', text: 'help people' },
  ],
  sentences: [
    {
      before: 'As a princess, I would wear', after: '.',
      options: [{ emoji: '👗', text: 'a long pink dress' }, { emoji: '👑', text: 'a shiny crown' }, { emoji: '👠', text: 'glass shoes' }, { emoji: '💍', text: 'a pretty ring' }],
    },
    {
      before: 'I would live in', after: '.',
      options: [{ emoji: '🏰', text: 'a big castle' }, { emoji: '🌊', text: 'a castle by the sea' }, { emoji: '☁️', text: 'a castle in the clouds' }, { emoji: '🌲', text: 'a castle in the forest' }],
    },
    {
      before: "I'd like to ride", after: '.',
      options: [{ emoji: '🐴', text: 'a white horse' }, { emoji: '🦄', text: 'a unicorn' }, { emoji: '🐉', text: 'a friendly dragon' }, { emoji: '🐘', text: 'an elephant' }],
    },
    {
      before: 'A kind princess would', after: '.',
      options: [{ emoji: '🤝', text: 'help poor people' }, { emoji: '🍞', text: 'give food to hungry children' }, { emoji: '🐶', text: 'look after lost animals' }, { emoji: '🏫', text: 'build a school for children' }, { emoji: '🌳', text: 'plant trees in the town' }],
    },
    {
      before: 'I would invite', after: 'to my castle.',
      options: [{ emoji: '👧', text: 'my little sister' }, { emoji: '👫', text: 'all my friends' }, { emoji: '👵', text: 'my grandma' }, { emoji: '👩‍🏫', text: 'my teacher' }],
    },
    {
      before: 'In the evening, I would', after: '.',
      options: [{ emoji: '💃', text: 'dance at the ball' }, { emoji: '🎻', text: 'listen to music' }, { emoji: '🍰', text: 'eat a big cake' }, { emoji: '🎆', text: 'watch the fireworks' }],
    },
  ],
  questions: [
    { ask: 'If you were a princess, what would you wear?', answer: 'I would wear …' },
    { ask: 'Where would you live?', answer: 'I would live in …' },
    { ask: 'What animal would you like to ride?', answer: "I'd like to ride …" },
    { ask: 'How would you help people?', answer: 'I would help … / I would give …' },
    { ask: 'Who would you invite to your castle?', answer: 'I would invite …' },
    { ask: 'What would you do in the evening?', answer: 'In the evening, I would …' },
  ],
  orders: [
    {
      title: 'My princess day, from morning to night',
      steps: [
        { emoji: '🛏️', text: 'Wake up in my big castle bed' },
        { emoji: '👗', text: 'Put on my long dress and my shiny crown' },
        { emoji: '🍓', text: 'Have breakfast with the king and queen' },
        { emoji: '🐴', text: 'Ride my white horse into the town' },
        { emoji: '🍞', text: 'Give bread to hungry children in the town' },
        { emoji: '🏰', text: 'Ride back to the castle in the afternoon' },
        { emoji: '💃', text: 'Dance at the ball in the evening' },
        { emoji: '🎆', text: 'Watch the fireworks at night' },
        { emoji: '😴', text: 'Take off my crown and go to sleep' },
      ],
    },
  ],
  myTurn: [
    'If I were a princess for one day, I would wear ___.',
    'In the morning, I would ___.',
    'Then, I would ___.',
    'I would help ___.',
    'In the evening, I would ___.',
    'Finally, I would ___.',
  ],
  tips: {
    look: '"crown" là vương miện, "castle" là lâu đài, "ball" ở đây là buổi dạ tiệc, không phải quả bóng.',
    sentence: '"I would…" là "em sẽ…" khi tưởng tượng. "I\'d like to…" là "em muốn…". Sau would luôn là động từ nguyên thể: "I would wear", không nói "I would wearing".',
    ask: 'Bé trả lời gì cũng khen, đây là bài tưởng tượng. Hỏi thêm "Why?" để bé nói dài hơn.',
    play: 'Cho bé đội vương miện giấy hoặc mặc váy đẹp rồi kể ngày làm công chúa, bé sẽ hào hứng nói nhiều hơn.',
    myTurn: 'Nhấn mạnh công chúa tốt bụng: hỏi "How would you help people?" để bé nghĩ về việc giúp người khác.',
  },
};
