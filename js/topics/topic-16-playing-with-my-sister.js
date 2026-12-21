// Topic 16 · Playing with My Sister (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 16,
  title: 'Playing with My Sister',
  icon: '👧',
  sticker: '🎀',
  words: [
    { emoji: '🙈', text: 'hide and seek' },
    { emoji: '🪆', text: 'dolls' },
    { emoji: '🧸', text: 'teddy bear' },
    { emoji: '🧱', text: 'building blocks' },
    { emoji: '🧩', text: 'puzzle' },
    { emoji: '🎲', text: 'board game' },
    { emoji: '🏠', text: 'play house' },
    { emoji: '⚽', text: 'play catch' },
    { emoji: '🔟', text: 'count to ten' },
    { emoji: '🚪', text: 'hide behind the door' },
    { emoji: '🤝', text: 'share my toys' },
    { emoji: '🔄', text: 'take turns' },
    { emoji: '🧺', text: 'tidy up the toys' },
  ],
  sentences: [
    {
      before: 'I play', after: 'with my little sister.',
      options: [{ emoji: '🙈', text: 'hide and seek' }, { emoji: '⚽', text: 'catch' }, { emoji: '🏠', text: 'house' }, { emoji: '🎲', text: 'a board game' }],
    },
    {
      before: 'We play with', after: '.',
      options: [{ emoji: '🪆', text: 'her dolls' }, { emoji: '🧸', text: 'my teddy bear' }, { emoji: '🧱', text: 'building blocks' }, { emoji: '⚽', text: 'a ball' }],
    },
    {
      before: 'I share my', after: 'with my little sister.',
      options: [{ emoji: '🧸', text: 'toys' }, { emoji: '🖍️', text: 'crayons' }, { emoji: '🍪', text: 'snacks' }, { emoji: '📚', text: 'books' }],
    },
    {
      before: 'My little sister is', after: '.',
      options: [{ emoji: '🚪', text: 'hiding behind the door' }, { emoji: '🛏️', text: 'hiding under the bed' }, { emoji: '🔟', text: 'counting to ten' }, { emoji: '😂', text: 'laughing' }],
    },
    {
      before: 'We take turns to', after: '.',
      options: [{ emoji: '⚽', text: 'throw the ball' }, { emoji: '🎲', text: 'roll the dice' }, { emoji: '🛴', text: 'ride the scooter' }, { emoji: '🧩', text: 'put in a puzzle piece' }],
    },
    {
      before: "Let's", after: '!',
      options: [{ emoji: '🙈', text: 'play hide and seek' }, { emoji: '🧱', text: 'build a tower' }, { emoji: '🧩', text: 'do a puzzle' }, { emoji: '🧺', text: 'tidy up the toys' }],
    },
  ],
  questions: [
    { ask: 'How old is your little sister?', answer: 'She is … years old.' },
    { ask: 'What do you play with your little sister?', answer: 'We play …' },
    { ask: 'Where do you like to hide?', answer: 'I like to hide behind / under …' },
    { ask: 'Do you share your toys with her?', answer: 'Yes, I share my … with her.' },
    { ask: 'Who goes first?', answer: '… goes first. Then it is my / her turn.' },
    { ask: 'Who tidies up the toys?', answer: 'We tidy up the toys together.' },
  ],
  orders: [
    {
      title: 'Playing hide and seek',
      steps: [
        { emoji: '✊', text: 'Play rock, paper, scissors to choose who counts' },
        { emoji: '🙈', text: 'Cover my eyes with my hands' },
        { emoji: '🔟', text: 'Count to ten slowly' },
        { emoji: '🗣️', text: 'Shout "Ready or not, here I come!" and open my eyes' },
        { emoji: '🚪', text: 'Look under the bed and behind the door' },
        { emoji: '👂', text: 'Hear a little laugh from the sofa' },
        { emoji: '🛋️', text: 'Find my little sister behind the sofa' },
        { emoji: '😂', text: 'Laugh together' },
        { emoji: '🔄', text: 'Now it is her turn to count' },
      ],
    },
  ],
  myTurn: [
    'My little sister is ___ years old.',
    'We like to play ___.',
    'First, we ___.',
    'Then, my little sister ___.',
    'I share my ___ with her.',
    'Finally, we tidy up the ___.',
  ],
  tips: {
    look: '"hide and seek" là trốn tìm, "take turns" là lần lượt, "share" là chia sẻ. Lúc hai chị em chơi thật, bố mẹ nói luôn tên trò bằng tiếng Anh.',
    sentence: '"My little sister is hiding…" là thì hiện tại tiếp diễn: is + động từ thêm -ing. Bé hay quên "is", nhắc nhẹ.',
    ask: 'Hỏi về em gái thật của bé: em mấy tuổi, hay trốn ở đâu. Bé được kể chuyện nhà mình sẽ nói nhiều hơn.',
    play: 'Chơi trốn tìm thật ở nhà: người đếm đếm "one, two… ten" và hô "Ready or not, here I come!".',
    myTurn: 'Khi bé kể, khen ngay những lúc bé nói "my turn / her turn". Đây là câu hai chị em dùng được hằng ngày.',
  },
};
