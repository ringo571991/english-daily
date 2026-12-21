// Topic 29 · Singing and Dancing (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 29,
  title: 'Singing and Dancing',
  icon: '🎤',
  sticker: '🎵',
  words: [
    { emoji: '🎶', text: 'sing a song' },
    { emoji: '💃', text: 'dance' },
    { emoji: '🎤', text: 'microphone' },
    { emoji: '🎹', text: 'piano' },
    { emoji: '🎸', text: 'guitar' },
    { emoji: '🥁', text: 'drum' },
    { emoji: '🎻', text: 'violin' },
    { emoji: '👏', text: 'clap my hands' },
    { emoji: '🦶', text: 'stamp my feet' },
    { emoji: '👋', text: 'wave my arms' },
    { emoji: '🔄', text: 'turn around' },
    { emoji: '🎭', text: 'stage' },
  ],
  sentences: [
    {
      before: 'I like', after: '.',
      options: [{ emoji: '🎶', text: 'singing' }, { emoji: '💃', text: 'dancing' }, { emoji: '🎹', text: 'playing the piano' }, { emoji: '🥁', text: 'playing the drum' }],
    },
    {
      before: 'I can', after: '.',
      options: [{ emoji: '👏', text: 'clap my hands' }, { emoji: '🦶', text: 'stamp my feet' }, { emoji: '🔄', text: 'turn around' }, { emoji: '👋', text: 'wave my arms' }],
    },
    {
      before: "I'm singing with", after: '.',
      options: [{ emoji: '👩', text: 'Mom' }, { emoji: '👧', text: 'my little sister' }, { emoji: '👫', text: 'my friends' }, { emoji: '👵', text: 'my grandma' }],
    },
    {
      before: "Let's play the", after: '!',
      options: [{ emoji: '🎹', text: 'piano' }, { emoji: '🎸', text: 'guitar' }, { emoji: '🥁', text: 'drum' }, { emoji: '🎻', text: 'violin' }],
    },
    {
      before: 'My favorite song is about', after: '.',
      options: [{ emoji: '⭐', text: 'a little star' }, { emoji: '🦈', text: 'a baby shark' }, { emoji: '🌈', text: 'the rainbow' }, { emoji: '🐘', text: 'animals' }],
    },
    {
      before: 'We sing and dance', after: '.',
      options: [{ emoji: '🏫', text: 'at school' }, { emoji: '🏠', text: 'at home' }, { emoji: '🎂', text: 'at a birthday party' }, { emoji: '🧧', text: 'at Tet' }],
    },
  ],
  questions: [
    { ask: 'Do you like singing or dancing?', answer: 'I like …' },
    { ask: "What's your favorite song?", answer: 'My favorite song is …' },
    { ask: 'Who do you sing with?', answer: 'I sing with …' },
    { ask: 'Can you play the piano?', answer: "Yes, I can. / No, I can't." },
    { ask: 'What can you do when you dance?', answer: 'I can … and …' },
    { ask: 'Where do you sing and dance?', answer: 'We sing and dance …' },
  ],
  orders: [
    {
      title: 'Our dance at the school show',
      steps: [
        { emoji: '👗', text: 'Put on my dance dress' },
        { emoji: '🎭', text: 'Wait behind the stage with my friends' },
        { emoji: '🚶', text: 'Walk onto the stage' },
        { emoji: '🧍', text: 'Stand in my place' },
        { emoji: '🎵', text: 'Listen for the music to start' },
        { emoji: '🎤', text: 'Sing the first song' },
        { emoji: '💃', text: 'Dance to the second song' },
        { emoji: '🙇', text: 'Bow and listen to everyone clap for us' },
        { emoji: '👋', text: 'Wave goodbye and walk off the stage' },
      ],
    },
    {
      title: 'Head, Shoulders, Knees and Toes',
      steps: [
        { emoji: '🧍', text: 'Stand up' },
        { emoji: '🙆', text: 'Touch my head' },
        { emoji: '🤷', text: 'Touch my shoulders' },
        { emoji: '🦵', text: 'Touch my knees' },
        { emoji: '🦶', text: 'Touch my toes' },
        { emoji: '🔁', text: 'Touch my knees and toes again' },
        { emoji: '👀', text: 'Touch my eyes and ears' },
        { emoji: '👄', text: 'Touch my mouth and nose' },
        { emoji: '👏', text: 'Clap my hands at the end' },
      ],
    },
  ],
  myTurn: [
    'I like ___.',
    'My favorite song is ___.',
    'When I dance, first I ___. Then I ___.',
    'I sing with ___.',
    'I can play the ___. / I can\'t play the ___.',
  ],
  tips: {
    look: 'Vừa nói vừa làm động tác: "clap my hands" thì vỗ tay, "stamp my feet" thì dậm chân. Bé nhớ từ nhanh hơn nhiều khi được cử động.',
    sentence: 'Sau "I like" động từ thêm -ing: "I like singing", không nói "I like sing". Nhạc cụ có "the": "play the piano".',
    ask: 'Mở bài hát bé thích rồi hỏi "What\'s this song about?". Bé chỉ cần nói một từ như "a star" cũng được, mẹ nhắc lại thành câu.',
    play: 'Bật bài "Head, Shoulders, Knees and Toes" cho bé vừa hát vừa chạm, sau đó mới chơi Put in Order.',
    myTurn: 'Cho bé tự nghĩ ra một điệu nhảy và tả bằng "First… Then… Last…". Mẹ làm theo đúng lời bé nói.',
  },
};
