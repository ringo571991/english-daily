// Topic 9 · Washing the Dishes (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 9,
  title: 'Washing the Dishes',
  icon: '🍽️',
  sticker: '🧼',
  words: [
    { emoji: '🍽️', text: 'plate' },
    { emoji: '🥣', text: 'bowl' },
    { emoji: '🥢', text: 'chopsticks' },
    { emoji: '🥄', text: 'spoon' },
    { emoji: '☕', text: 'cup' },
    { emoji: '🥛', text: 'glass' },
    { emoji: '🍳', text: 'frying pan' },
    { emoji: '🧽', text: 'sponge' },
    { emoji: '🧴', text: 'washing-up liquid' },
    { emoji: '🚰', text: 'tap' },
    { emoji: '💦', text: 'rinse the dishes' },
    { emoji: '🧤', text: 'rubber gloves' },
    { emoji: '🧺', text: 'dish rack' },
  ],
  sentences: [
    {
      before: 'I wash', after: '.',
      options: [{ emoji: '🥣', text: 'the bowls' }, { emoji: '🍽️', text: 'the plates' }, { emoji: '🥢', text: 'the chopsticks' }, { emoji: '☕', text: 'the cups' }],
    },
    {
      before: 'I wash the dishes with', after: '.',
      options: [{ emoji: '🧽', text: 'a sponge' }, { emoji: '🧴', text: 'washing-up liquid' }, { emoji: '💧', text: 'warm water' }],
    },
    {
      before: "I'm", after: '.',
      options: [{ emoji: '🧤', text: 'putting on my rubber gloves' }, { emoji: '🧽', text: 'washing the bowls' }, { emoji: '💦', text: 'rinsing the plates' }, { emoji: '🧺', text: 'putting the cups on the dish rack' }],
    },
    {
      before: 'After dinner, I help', after: 'wash the dishes.',
      options: [{ emoji: '👩', text: 'my mom' }, { emoji: '👵', text: 'my grandma' }, { emoji: '👨', text: 'my dad' }],
    },
    {
      before: 'Be careful! The', after: 'can break.',
      options: [{ emoji: '🍽️', text: 'plates' }, { emoji: '🥣', text: 'bowls' }, { emoji: '☕', text: 'cups' }, { emoji: '🥛', text: 'glasses' }],
    },
    {
      before: 'My little sister', after: '.',
      options: [{ emoji: '🍽️', text: 'takes the plates to the kitchen' }, { emoji: '🥢', text: 'puts the chopsticks away' }, { emoji: '🥄', text: 'dries the spoons' }],
    },
  ],
  questions: [
    { ask: 'Who washes the dishes in your house?', answer: 'My … washes the dishes.' },
    { ask: 'What do you wash?', answer: 'I wash the … and the …' },
    { ask: 'What do you use to wash the dishes?', answer: 'I use a sponge and washing-up liquid.' },
    { ask: 'Where do you put the clean dishes?', answer: 'I put them on the …' },
    { ask: 'What can break?', answer: 'The … can break.' },
    { ask: 'Do you like washing the dishes?', answer: "Yes, I do. / No, I don't. I like …" },
  ],
  orders: [
    {
      title: 'Washing the dishes after dinner',
      steps: [
        { emoji: '🍽️', text: 'Take the dirty dishes to the sink' },
        { emoji: '🗑️', text: 'Scrape the leftover food into the bin' },
        { emoji: '🚰', text: 'Then turn on the tap and wet the sponge' },
        { emoji: '🧴', text: 'Put some washing-up liquid on the sponge' },
        { emoji: '🧽', text: 'Wash the bowls, plates and chopsticks with the sponge' },
        { emoji: '💦', text: 'Rinse the dishes, then turn off the tap' },
        { emoji: '🧺', text: 'Put the dishes on the dish rack' },
        { emoji: '⏳', text: 'Wait for the dishes to dry' },
        { emoji: '🚪', text: 'Put the dry dishes in the cupboard' },
      ],
    },
  ],
  myTurn: [
    'After dinner, I help ___ wash the dishes.',
    'First, I take the ___ to the sink.',
    'Then, I put washing-up liquid on the ___.',
    'Next, I wash the ___ and rinse them.',
    'After that, I put the dishes on the ___.',
    'Finally, the kitchen is clean!',
  ],
  tips: {
    look: 'Đứng cạnh bồn rửa thật, cầm từng thứ lên: bowl, plate, chopsticks, spoon. Bé gọi tên trước khi rửa.',
    sentence: '"chopsticks" luôn có "s" vì đũa đi đôi. "washing-up liquid" là nước rửa bát.',
    ask: 'Hỏi bé tối nay nhà mình ăn bằng những gì để bé đếm: "three bowls, four plates".',
    play: 'Bắt đầu cho bé rửa đồ nhựa, đũa và thìa trước. Bát đĩa sứ để bé làm khi đã quen tay.',
    myTurn: 'Thêm chi tiết về em: "My little sister dries the spoons." Hai chị em cùng làm sẽ thích hơn.',
  },
};
