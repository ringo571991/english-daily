// Topic 36 · My Favorite Season (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 36,
  title: 'My Favorite Season',
  icon: '🍂',
  sticker: '🌸',
  words: [
    { emoji: '🌸', text: 'spring' },
    { emoji: '🌞', text: 'summer' },
    { emoji: '🍂', text: 'autumn' },
    { emoji: '⛄', text: 'winter' },
    { emoji: '🌺', text: 'flowers' },
    { emoji: '🍃', text: 'leaves' },
    { emoji: '🏖️', text: 'beach' },
    { emoji: '🧧', text: 'lucky money' },
    { emoji: '🥮', text: 'mooncake' },
    { emoji: '🏮', text: 'lantern' },
  ],
  sentences: [
    {
      before: 'My favorite season is', after: '.',
      options: [{ emoji: '🌸', text: 'spring' }, { emoji: '🌞', text: 'summer' }, { emoji: '🍂', text: 'autumn' }, { emoji: '⛄', text: 'winter' }],
    },
    {
      before: 'In summer, I', after: '.',
      options: [{ emoji: '🏖️', text: 'go to the beach' }, { emoji: '🏊', text: 'go swimming' }, { emoji: '🍦', text: 'eat ice cream' }, { emoji: '🏕️', text: 'go on holiday' }],
    },
    {
      before: 'In spring, we have', after: '.',
      options: [{ emoji: '🧧', text: 'the Tet holiday' }, { emoji: '🌺', text: 'lots of flowers' }, { emoji: '🌦️', text: 'light rain' }],
    },
    {
      before: 'In autumn, I', after: '.',
      options: [{ emoji: '🥮', text: 'eat mooncakes' }, { emoji: '🏮', text: 'play with lanterns' }, { emoji: '🏫', text: 'go back to school' }],
    },
    {
      before: 'In winter, it is', after: '.',
      options: [{ emoji: '🥶', text: 'cold' }, { emoji: '💨', text: 'windy' }, { emoji: '☁️', text: 'cloudy' }],
    },
  ],
  questions: [
    { ask: "What's your favorite season?", answer: 'My favorite season is …' },
    { ask: 'Why do you like it?', answer: 'Because I can …' },
    { ask: "What's the weather like in summer?", answer: "It's hot and sunny." },
    { ask: 'What do you do in winter?', answer: 'In winter, I wear a jacket and …' },
    { ask: 'When is Tet?', answer: 'Tet is in spring.' },
    { ask: 'What season is it now?', answer: "It's … now." },
  ],
  orders: [
    {
      title: 'My Tet holiday',
      steps: [
        { emoji: '🧹', text: 'Clean the house' },
        { emoji: '🌸', text: 'Buy flowers and new clothes' },
        { emoji: '🍲', text: 'Cook a big meal on New Year\'s Eve' },
        { emoji: '🎆', text: 'Watch the fireworks at midnight' },
        { emoji: '👘', text: 'Put on my new clothes in the morning' },
        { emoji: '🙏', text: 'Say "Happy New Year!" to my grandparents' },
        { emoji: '🧧', text: 'Get lucky money' },
        { emoji: '🏠', text: 'Visit my family and friends' },
      ],
    },
  ],
  myTurn: [
    'My favorite season is ___.',
    'In ___, the weather is ___.',
    'I can ___ and ___.',
    "I don't like ___ because it is ___.",
    'Tet is in spring. At Tet, I ___ and I ___.',
  ],
  tips: {
    look: '"autumn" là Anh-Anh, Anh-Mỹ hay nói "fall". Miền Nam chỉ có mùa mưa và mùa khô, có thể dạy thêm "rainy season" và "dry season".',
    sentence: 'Tên mùa không viết hoa: spring, summer. Nhưng "Tet" là tên lễ nên viết hoa.',
    ask: 'Hỏi thêm về mùa của ông bà, của em gái thích, để bé nói thêm câu.',
    play: 'Quy trình ngày Tết có nhiều việc bé đã làm thật, cho bé kể thêm chi tiết của nhà mình.',
  },
};
