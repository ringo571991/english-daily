// Topic 34 · Visiting the Zoo (Stage 3). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 34,
  title: 'Visiting the Zoo',
  icon: '🦁',
  sticker: '🦒',
  words: [
    { emoji: '🦒', text: 'giraffe' },
    { emoji: '🐘', text: 'elephant' },
    { emoji: '🐒', text: 'monkey' },
    { emoji: '🐅', text: 'tiger' },
    { emoji: '🦁', text: 'lion' },
    { emoji: '🦓', text: 'zebra' },
    { emoji: '🦛', text: 'hippo' },
    { emoji: '🐊', text: 'crocodile' },
    { emoji: '🐧', text: 'penguin' },
    { emoji: '🦜', text: 'parrot' },
    { emoji: '🦘', text: 'kangaroo' },
    { emoji: '🐍', text: 'snake' },
    { emoji: '🎟️', text: 'ticket' },
    { emoji: '📸', text: 'take a photo' },
  ],
  sentences: [
    {
      before: 'Last weekend, I went to the zoo with', after: '.',
      options: [{ emoji: '👨‍👩‍👧', text: 'my family' }, { emoji: '👩', text: 'Mom' }, { emoji: '👧', text: 'my little sister' }, { emoji: '👴', text: 'my grandpa' }, { emoji: '🏫', text: 'my class' }],
    },
    {
      before: 'At the zoo, I saw', after: '.',
      options: [{ emoji: '🦒', text: 'a tall giraffe' }, { emoji: '🐘', text: 'a big elephant' }, { emoji: '🐒', text: 'a funny monkey' }, { emoji: '🐅', text: 'a scary tiger' }, { emoji: '🦜', text: 'a colorful parrot' }],
    },
    {
      before: 'The', after: 'is bigger than the monkey.',
      options: [{ emoji: '🐘', text: 'elephant' }, { emoji: '🦛', text: 'hippo' }, { emoji: '🦒', text: 'giraffe' }, { emoji: '🐻', text: 'bear' }, { emoji: '🐊', text: 'crocodile' }],
    },
    {
      before: 'The elephant is', after: 'than the monkey.',
      options: [{ emoji: '🐘', text: 'bigger' }, { emoji: '📏', text: 'taller' }, { emoji: '⚖️', text: 'heavier' }, { emoji: '💪', text: 'stronger' }],
    },
    {
      before: 'My favorite animal was the', after: '.',
      options: [{ emoji: '🐧', text: 'penguin' }, { emoji: '🐒', text: 'monkey' }, { emoji: '🐘', text: 'elephant' }, { emoji: '🦘', text: 'kangaroo' }, { emoji: '🦜', text: 'parrot' }],
    },
    {
      before: 'At the zoo, I', after: '.',
      options: [{ emoji: '📸', text: 'took photos of the animals' }, { emoji: '🐐', text: 'fed the goats' }, { emoji: '🍦', text: 'ate an ice cream' }, { emoji: '🐼', text: 'bought a toy panda' }],
    },
  ],
  questions: [
    { ask: 'When did you go to the zoo?', answer: 'I went to the zoo last …' },
    { ask: 'Who did you go with?', answer: 'I went with my …' },
    { ask: 'What animals did you see?', answer: 'I saw … and …' },
    { ask: 'Which is bigger, the elephant or the monkey?', answer: 'The … is bigger than the …' },
    { ask: 'What was your favorite animal?', answer: 'My favorite animal was the … because it was …' },
    { ask: 'What did you eat at the zoo?', answer: 'I ate …' },
  ],
  orders: [
    {
      title: 'Our day at the zoo',
      steps: [
        { emoji: '🚗', text: 'Drive to the zoo with my family' },
        { emoji: '🎟️', text: 'Buy our tickets and take a map at the gate' },
        { emoji: '🦁', text: 'In the morning, walk round and see the lions and tigers' },
        { emoji: '🥪', text: 'At noon, sit on a bench and eat our lunch' },
        { emoji: '🗑️', text: 'Put our rubbish in the bin' },
        { emoji: '🦒', text: 'After lunch, feed the giraffes some leaves' },
        { emoji: '🙌', text: 'Wash my hands after feeding the giraffes' },
        { emoji: '🛍️', text: 'Buy a toy at the gift shop on the way out' },
        { emoji: '🏠', text: 'Drive home and tell Grandma about our day' },
      ],
    },
  ],
  myTurn: [
    'Last ___, I went to the zoo with ___.',
    'First, we saw ___.',
    'Then, we ___.',
    'The ___ was bigger than the ___.',
    'My favorite animal was the ___.',
    'Finally, we ___ and went home.',
  ],
  tips: {
    look: 'Đọc tên con vật kèm một tính từ: "a tall giraffe", "a big elephant", "a funny monkey". Bé tả được con vật chứ không chỉ gọi tên.',
    sentence: 'So sánh hơn: tính từ ngắn thêm -er rồi "than". Chú ý: big → bigger (gấp đôi g), heavy → heavier (y đổi thành i).',
    ask: 'Chuyến đi đã xong nên dùng quá khứ: go → went, see → saw, eat → ate. Bé nói "I see" thì bố mẹ nhắc nhẹ "I saw".',
    play: 'Xem ảnh con vật trong sách hoặc trên TV, chỉ hai con và hỏi "Which is bigger?". Bé trả lời bằng cả câu.',
    myTurn: 'Có ảnh đi sở thú thật thì mở ra cho bé vừa xem vừa kể, bé nhớ chi tiết hơn nhiều.',
  },
};
