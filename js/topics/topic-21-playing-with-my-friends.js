// Topic 21 · Playing with My Friends (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 21,
  title: 'Playing with My Friends',
  icon: '🤸',
  sticker: '🎈',
  words: [
    { emoji: '⚽', text: 'play football' },
    { emoji: '🏸', text: 'play badminton' },
    { emoji: '⚾', text: 'play catch' },
    { emoji: '🙈', text: 'play hide and seek' },
    { emoji: '🎮', text: 'play video games' },
    { emoji: '🚲', text: 'ride a bike' },
    { emoji: '🛴', text: 'ride a scooter' },
    { emoji: '🪁', text: 'fly a kite' },
    { emoji: '🖍️', text: 'draw with chalk' },
    { emoji: '🏖️', text: 'build a sandcastle' },
    { emoji: '🎠', text: 'playground' },
    { emoji: '🍪', text: 'share a snack' },
  ],
  sentences: [
    {
      before: 'I play', after: 'with my friends.',
      options: [{ emoji: '⚽', text: 'football' }, { emoji: '🏸', text: 'badminton' }, { emoji: '⚾', text: 'catch' }, { emoji: '🙈', text: 'hide and seek' }, { emoji: '🎮', text: 'video games' }],
    },
    {
      before: 'We like', after: '.',
      options: [{ emoji: '🚲', text: 'riding our bikes' }, { emoji: '🪁', text: 'flying kites' }, { emoji: '🛴', text: 'riding scooters' }, { emoji: '🖍️', text: 'drawing with chalk' }],
    },
    {
      before: 'We play in', after: '.',
      options: [{ emoji: '🌳', text: 'the park' }, { emoji: '🎠', text: 'the playground' }, { emoji: '🌻', text: 'my garden' }, { emoji: '🏠', text: "my friend's house" }],
    },
    {
      before: 'My friend is', after: '.',
      options: [{ emoji: '😊', text: 'kind' }, { emoji: '😂', text: 'funny' }, { emoji: '🤗', text: 'friendly' }, { emoji: '🧠', text: 'clever' }],
    },
    {
      before: "Let's", after: '!',
      options: [{ emoji: '⚽', text: 'play football' }, { emoji: '🪁', text: 'fly a kite' }, { emoji: '🚲', text: 'ride our bikes' }, { emoji: '🙈', text: 'play hide and seek' }],
    },
    {
      before: 'Can I', after: ', please?',
      options: [{ emoji: '🙋', text: 'play with you' }, { emoji: '⚽', text: 'borrow your ball' }, { emoji: '🔄', text: 'have a turn' }, { emoji: '👫', text: 'join your team' }],
    },
  ],
  questions: [
    { ask: "What's your best friend's name?", answer: "My best friend's name is …" },
    { ask: 'What do you play with your friends?', answer: 'We play …' },
    { ask: 'Where do you play?', answer: 'We play in …' },
    { ask: 'What is your friend like?', answer: 'She is … and …' },
    { ask: 'Can you ride a bike?', answer: "Yes, I can. / No, I can't." },
    { ask: 'What do you say when you want to play?', answer: 'Can I play with you, please?' },
  ],
  orders: [
    {
      title: 'Flying a kite with my friends',
      steps: [
        { emoji: '🌳', text: 'Go to the park with my friends' },
        { emoji: '🌬️', text: 'Wait for a windy moment' },
        { emoji: '🧵', text: 'Hold the string and ask my friend to hold up the kite' },
        { emoji: '🏃', text: 'Run fast into the wind' },
        { emoji: '🙌', text: 'Tell my friend to let go of the kite' },
        { emoji: '🪁', text: 'Watch the kite go up' },
        { emoji: '➰', text: 'Let out more string so it flies higher' },
        { emoji: '🤝', text: 'Give my friend a turn with the string' },
        { emoji: '🔄', text: 'Wind the string back at the end' },
      ],
    },
  ],
  myTurn: [
    "My best friend's name is ___.",
    'She is ___ and ___.',
    'We play in ___.',
    'First, we ___.',
    'Then, we ___.',
    'I like playing with my friends because ___.',
  ],
  tips: {
    look: 'Nhiều trò đi với "play" (play football, play catch) nhưng xe và diều thì dùng "ride" và "fly": ride a bike, fly a kite.',
    sentence: '"Can I…, please?" là câu xin phép lịch sự. Dạy bé dùng khi muốn vào chơi cùng nhóm bạn ở công viên.',
    ask: 'Hỏi về một người bạn thật của bé: tên gì, tính thế nào ("kind", "funny"). Bé tả bạn thật sẽ dễ nói hơn.',
    play: 'Lần tới thả diều thật, bố mẹ đọc từng bước cho bé nghe rồi để bé tự nói bước tiếp theo.',
    myTurn: 'Câu cuối có "because" để bé tập giải thích lý do. Lý do ngắn như "it\'s fun" là được.',
  },
};
