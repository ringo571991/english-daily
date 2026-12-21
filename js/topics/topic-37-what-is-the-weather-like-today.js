// Topic 37 · What Is the Weather Like Today? (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 37,
  title: 'What Is the Weather Like Today?',
  icon: '🌦️',
  sticker: '🌈',
  words: [
    { emoji: '☀️', text: 'sunny' },
    { emoji: '☁️', text: 'cloudy' },
    { emoji: '🌧️', text: 'rainy' },
    { emoji: '💨', text: 'windy' },
    { emoji: '⛈️', text: 'stormy' },
    { emoji: '❄️', text: 'snowy' },
    { emoji: '🥵', text: 'hot' },
    { emoji: '🥶', text: 'cold' },
    { emoji: '🌈', text: 'rainbow' },
    { emoji: '☂️', text: 'umbrella' },
  ],
  sentences: [
    {
      before: 'Today it is', after: '.',
      options: [{ emoji: '☀️', text: 'sunny' }, { emoji: '☁️', text: 'cloudy' }, { emoji: '🌧️', text: 'rainy' }, { emoji: '💨', text: 'windy' }],
    },
    {
      before: 'It is hot, so I', after: '.',
      options: [{ emoji: '🍦', text: 'eat ice cream' }, { emoji: '🏊', text: 'go swimming' }, { emoji: '🧢', text: 'wear a cap' }],
    },
    {
      before: 'It is rainy, so I', after: '.',
      options: [{ emoji: '☂️', text: 'take my umbrella' }, { emoji: '🧥', text: 'wear my raincoat' }, { emoji: '🏠', text: 'play inside' }],
    },
    {
      before: 'It is cold, so I', after: '.',
      options: [{ emoji: '🧥', text: 'wear a jacket' }, { emoji: '🧣', text: 'wear a scarf' }, { emoji: '🥛', text: 'drink warm milk' }],
    },
    {
      before: 'I can see', after: 'in the sky.',
      options: [{ emoji: '☀️', text: 'the sun' }, { emoji: '☁️', text: 'big clouds' }, { emoji: '🌈', text: 'a rainbow' }, { emoji: '🌙', text: 'the moon' }],
    },
  ],
  questions: [
    { ask: "What's the weather like today?", answer: "It's … today." },
    { ask: 'Is it hot or cold?', answer: "It's …" },
    { ask: 'What do you wear when it is rainy?', answer: 'I wear my raincoat and my rain boots.' },
    { ask: 'What do you like to do on a sunny day?', answer: 'On a sunny day, I like to …' },
    { ask: "What's your favorite weather?", answer: 'I like … weather because I can …' },
    { ask: 'What can you see in the sky?', answer: 'I can see …' },
  ],
  orders: [
    {
      title: 'Going out on a rainy day',
      steps: [
        { emoji: '🌧️', text: 'Look out of the window and see the rain' },
        { emoji: '🧥', text: 'Put on my raincoat and rain boots' },
        { emoji: '☂️', text: 'Take my umbrella' },
        { emoji: '🚪', text: 'Go outside' },
        { emoji: '☔', text: 'Open my umbrella' },
        { emoji: '💦', text: 'Jump over the puddles' },
        { emoji: '🏠', text: 'Come back home' },
        { emoji: '🌂', text: 'Close my umbrella at the door' },
        { emoji: '🥾', text: 'Take off my wet boots and raincoat' },
      ],
    },
  ],
  myTurn: [
    "Today it is ___. It isn't ___.",
    'I can see ___ in the sky.',
    'So I wear ___.',
    'On a ___ day, I like to ___.',
    'My favorite weather is ___ because ___.',
  ],
  tips: {
    look: 'Mỗi sáng mở cửa sổ, hỏi bé "What\'s the weather like today?" là luyện được ngay.',
    sentence: 'Câu "so I…" nối nguyên nhân với việc bé làm. Đây là bước đệm để bé nói câu dài hơn.',
    ask: 'Nhà mình ở miền Bắc hay miền Nam thì đổi câu hỏi cho đúng thời tiết thật bé thấy.',
    play: 'Hôm nào trời mưa thật, cho bé kể lại các bước trước khi ra khỏi nhà.',
  },
};
