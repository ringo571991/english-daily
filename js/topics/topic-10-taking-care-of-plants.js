// Topic 10 · Taking Care of Plants (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 10,
  title: 'Taking Care of Plants',
  icon: '🪴',
  sticker: '🌱',
  words: [
    { emoji: '🪴', text: 'pot plant' },
    { emoji: '💧', text: 'water the plants' },
    { emoji: '🍃', text: 'green leaves' },
    { emoji: '🍂', text: 'dead leaves' },
    { emoji: '🌸', text: 'flowers' },
    { emoji: '🌵', text: 'cactus' },
    { emoji: '🌿', text: 'mint' },
    { emoji: '🟫', text: 'soil' },
    { emoji: '☀️', text: 'sunlight' },
    { emoji: '🪟', text: 'windowsill' },
    { emoji: '🐛', text: 'caterpillar' },
    { emoji: '📏', text: 'measure the plant' },
  ],
  sentences: [
    {
      before: 'I water the plants', after: '.',
      options: [{ emoji: '🌅', text: 'in the morning' }, { emoji: '🌇', text: 'in the evening' }, { emoji: '📅', text: 'every day' }],
    },
    {
      before: 'My plant needs', after: '.',
      options: [{ emoji: '💧', text: 'water' }, { emoji: '☀️', text: 'sunlight' }, { emoji: '🟫', text: 'soil' }, { emoji: '🌬️', text: 'fresh air' }],
    },
    {
      before: 'There is a', after: 'on the balcony.',
      options: [{ emoji: '🪴', text: 'pot plant' }, { emoji: '🌵', text: 'cactus' }, { emoji: '🌹', text: 'rose' }, { emoji: '🌿', text: 'mint plant' }],
    },
    {
      before: 'The leaves are', after: '.',
      options: [{ emoji: '🍃', text: 'green' }, { emoji: '🍂', text: 'brown and dry' }, { emoji: '💦', text: 'wet' }],
    },
    {
      before: "I'm", after: '.',
      options: [{ emoji: '💧', text: 'watering the plants' }, { emoji: '✂️', text: 'cutting off the dead leaves' }, { emoji: '🪟', text: 'moving the plant to the window' }, { emoji: '📏', text: 'measuring my plant' }],
    },
    {
      before: 'Look! My plant has', after: '.',
      options: [{ emoji: '🌸', text: 'a new flower' }, { emoji: '🍃', text: 'new leaves' }, { emoji: '🐛', text: 'a caterpillar on it' }],
    },
  ],
  questions: [
    { ask: 'Do you have a plant at home?', answer: 'Yes, I do. I have a …' },
    { ask: 'Where is your plant?', answer: 'It is on the …' },
    { ask: 'When do you water the plants?', answer: 'I water the plants …' },
    { ask: 'What does a plant need?', answer: 'A plant needs … and …' },
    { ask: 'What color are the leaves?', answer: 'The leaves are …' },
    { ask: 'Who helps you take care of the plants?', answer: 'My … helps me.' },
  ],
  orders: [
    {
      title: 'Watering my pot plant',
      steps: [
        { emoji: '👀', text: 'Look at the droopy leaves' },
        { emoji: '👆', text: 'Touch the soil to check it is dry' },
        { emoji: '🚰', text: 'If the soil is dry, fill the watering can with water' },
        { emoji: '💧', text: 'Pour the water slowly onto the soil' },
        { emoji: '✋', text: 'Stop when water comes out at the bottom' },
        { emoji: '🍽️', text: 'Wait a few minutes, then empty the saucer' },
        { emoji: '🙌', text: 'Put the watering can back and wash my hands' },
        { emoji: '😊', text: 'Look at the happy leaves the next day' },
      ],
    },
    {
      title: 'Cleaning the leaves',
      steps: [
        { emoji: '🚰', text: 'Wet a soft cloth with water' },
        { emoji: '✊', text: 'Squeeze the cloth' },
        { emoji: '🍃', text: 'Then hold a leaf gently with one hand' },
        { emoji: '🧽', text: 'Wipe the top of the leaf' },
        { emoji: '🔄', text: 'Turn the leaf over and wipe the bottom' },
        { emoji: '🌿', text: 'Clean all the other leaves the same way' },
        { emoji: '🧺', text: 'Wash the cloth and hang it up' },
        { emoji: '🙌', text: 'Wash my hands' },
      ],
    },
  ],
  myTurn: [
    'I have a ___ at home. It is on the ___.',
    'First, I touch the soil. It is ___.',
    'Then, I water the plant ___.',
    'Next, I cut off the ___.',
    'After that, I put the plant near the ___.',
    'Finally, my plant is happy. It has ___.',
  ],
  tips: {
    look: 'Ra chỗ chậu cây thật trong nhà, chỉ vào lá, đất, hoa để bé gọi tên: leaves, soil, flowers.',
    sentence: '"leaf" số nhiều là "leaves", không phải "leafs". Bé hay nói sai chỗ này.',
    ask: 'Giao cho bé một chậu cây "của riêng con" và mỗi tối hỏi: "Did you water your plant today?"',
    play: 'Cho bé tưới cây thật theo đúng thứ tự trong trò: sờ đất trước, khô mới tưới.',
    myTurn: 'Mỗi tuần đo cây một lần, bé nói "My plant is 10 centimeters tall." Đây là bước đệm cho so sánh "taller" ở Movers.',
  },
};
