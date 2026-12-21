// Topic 19 · Watching TV with My Family (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 19,
  title: 'Watching TV with My Family',
  icon: '📺',
  sticker: '🍿',
  words: [
    { emoji: '🐭', text: 'cartoons' },
    { emoji: '📰', text: 'the news' },
    { emoji: '❓', text: 'a quiz show' },
    { emoji: '🍳', text: 'a cooking show' },
    { emoji: '🦁', text: 'an animal show' },
    { emoji: '🌦️', text: 'the weather forecast' },
    { emoji: '⚽', text: 'a football match' },
    { emoji: '🎛️', text: 'remote control' },
    { emoji: '🔛', text: 'turn on the TV' },
    { emoji: '📴', text: 'turn off the TV' },
    { emoji: '🔢', text: 'change the channel' },
    { emoji: '🔊', text: 'turn up the volume' },
    { emoji: '🛋️', text: 'sofa' },
    { emoji: '🍿', text: 'popcorn' },
  ],
  sentences: [
    {
      before: 'I like watching', after: '.',
      options: [{ emoji: '🐭', text: 'cartoons' }, { emoji: '❓', text: 'quiz shows' }, { emoji: '🍳', text: 'cooking shows' }, { emoji: '🦁', text: 'animal shows' }],
    },
    {
      before: 'My dad likes watching', after: '.',
      options: [{ emoji: '📰', text: 'the news' }, { emoji: '⚽', text: 'football matches' }, { emoji: '🌦️', text: 'the weather forecast' }, { emoji: '🎬', text: 'films' }],
    },
    {
      before: 'We watch TV', after: '.',
      options: [{ emoji: '🛋️', text: 'in the living room' }, { emoji: '🍽️', text: 'after dinner' }, { emoji: '📅', text: 'at the weekend' }, { emoji: '🌙', text: 'on Sunday evening' }],
    },
    {
      before: 'Can you', after: ', please?',
      options: [{ emoji: '🔛', text: 'turn on the TV' }, { emoji: '📴', text: 'turn off the TV' }, { emoji: '🔊', text: 'turn up the volume' }, { emoji: '🔉', text: 'turn down the volume' }, { emoji: '🔢', text: 'change the channel' }],
    },
    {
      before: 'When we watch TV, we', after: '.',
      options: [{ emoji: '🍿', text: 'eat popcorn' }, { emoji: '🍉', text: 'eat some fruit' }, { emoji: '🛋️', text: 'sit on the sofa' }, { emoji: '😂', text: 'laugh a lot' }],
    },
    {
      before: 'My little sister is', after: '.',
      options: [{ emoji: '🐭', text: 'watching cartoons' }, { emoji: '😂', text: 'laughing' }, { emoji: '🎤', text: 'singing along' }, { emoji: '😴', text: 'falling asleep' }],
    },
  ],
  questions: [
    { ask: 'What do you like watching on TV?', answer: 'I like watching …' },
    { ask: 'What does your dad like watching?', answer: 'He likes watching …' },
    { ask: 'When do you watch TV?', answer: 'We watch TV …' },
    { ask: 'Where do you sit?', answer: 'I sit on the sofa next to …' },
    { ask: 'Who has the remote control?', answer: '… has the remote control.' },
    { ask: 'What is your favorite cartoon?', answer: 'My favorite cartoon is …' },
  ],
  orders: [
    {
      title: 'TV time after dinner',
      steps: [
        { emoji: '🍽️', text: 'Finish dinner with my family' },
        { emoji: '🛋️', text: 'Sit on the sofa with my little sister' },
        { emoji: '🎛️', text: 'Then pick up the remote control' },
        { emoji: '🔛', text: 'Turn on the TV' },
        { emoji: '🔢', text: 'Choose the cartoon channel' },
        { emoji: '🔊', text: 'Then turn up the volume a little' },
        { emoji: '🐭', text: 'Watch cartoons and laugh' },
        { emoji: '🕘', text: 'Look at the clock: it is bedtime' },
        { emoji: '📴', text: 'Turn off the TV' },
        { emoji: '🛏️', text: 'Go to bed' },
      ],
    },
  ],
  myTurn: [
    'We watch TV ___.',
    'I sit on the sofa next to ___.',
    'First, I turn on the TV and choose ___.',
    'I like watching ___.',
    'My dad likes watching ___.',
    'Finally, we turn off the TV and ___.',
  ],
  tips: {
    look: '"turn on" là bật, "turn off" là tắt, "turn up / turn down" là tăng / giảm tiếng. Mỗi lần bật TV ở nhà, để bé tự nói "Turn on the TV" rồi mới bấm.',
    sentence: 'Sau "like" động từ thêm -ing: "I like watching cartoons". Với "My dad" thì "likes" có -s.',
    ask: 'Hỏi bé từng người trong nhà thích xem gì: "What does Mom like watching?" để bé luyện "She likes…".',
    play: 'Cho bé cầm điều khiển thật, bố mẹ ra lệnh bằng tiếng Anh ("Change the channel, please") và bé làm theo.',
    myTurn: 'Bé nên xem TV có giờ giấc. Bước "it is bedtime" là lúc dạy luôn thói quen tắt TV đi ngủ.',
  },
};
