// Topic 6 · Cleaning My Room (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 6,
  title: 'Cleaning My Room',
  icon: '🧹',
  sticker: '✨',
  words: [
    { emoji: '🛏️', text: 'make my bed' },
    { emoji: '🧸', text: 'put away my toys' },
    { emoji: '📦', text: 'toy box' },
    { emoji: '📚', text: 'bookshelf' },
    { emoji: '👕', text: 'fold my clothes' },
    { emoji: '🧦', text: 'dirty socks' },
    { emoji: '🧺', text: 'laundry basket' },
    { emoji: '🧹', text: 'sweep the floor' },
    { emoji: '🧽', text: 'wipe my desk' },
    { emoji: '🗑️', text: 'empty the bin' },
    { emoji: '🪟', text: 'open the window' },
    { emoji: '🪑', text: 'my chair' },
  ],
  sentences: [
    {
      before: 'Every morning, I', after: '.',
      options: [{ emoji: '🛏️', text: 'make my bed' }, { emoji: '🪟', text: 'open the window' }, { emoji: '👕', text: 'fold my pyjamas' }],
    },
    {
      before: 'I put my toys in', after: '.',
      options: [{ emoji: '📦', text: 'the toy box' }, { emoji: '🧺', text: 'the basket' }, { emoji: '🗄️', text: 'the drawer' }],
    },
    {
      before: 'I put my', after: 'on the shelf.',
      options: [{ emoji: '📚', text: 'books' }, { emoji: '🧸', text: 'teddy bear' }, { emoji: '🚗', text: 'toy cars' }, { emoji: '🖍️', text: 'crayons' }],
    },
    {
      before: "I'm", after: '.',
      options: [{ emoji: '🛏️', text: 'making my bed' }, { emoji: '🧹', text: 'sweeping the floor' }, { emoji: '👕', text: 'folding my clothes' }, { emoji: '🧽', text: 'wiping my desk' }],
    },
    {
      before: 'I clean my room with', after: '.',
      options: [{ emoji: '👩', text: 'my mom' }, { emoji: '👧', text: 'my little sister' }, { emoji: '👨', text: 'my dad' }],
    },
    {
      before: 'Now my room is', after: '!',
      options: [{ emoji: '✨', text: 'clean' }, { emoji: '👍', text: 'tidy' }, { emoji: '😍', text: 'beautiful' }],
    },
  ],
  questions: [
    { ask: 'When do you clean your room?', answer: 'I clean my room on …' },
    { ask: 'Who cleans your room with you?', answer: 'I clean my room with my …' },
    { ask: 'Do you make your bed every morning?', answer: "Yes, I do. / No, I don't." },
    { ask: 'Where do you put your toys?', answer: 'I put my toys in …' },
    { ask: 'What is on your desk?', answer: 'There are … on my desk.' },
    { ask: 'What are you doing now?', answer: "I'm …ing …" },
  ],
  orders: [
    {
      title: 'Making my bed',
      steps: [
        { emoji: '⏰', text: 'Wake up and stretch' },
        { emoji: '🛏️', text: 'Get out of bed' },
        { emoji: '🧸', text: 'Take my teddy and pillow off the bed' },
        { emoji: '👐', text: 'Then take off the blanket and shake it' },
        { emoji: '🖐️', text: 'Smooth the sheet, then fold the blanket' },
        { emoji: '🛏️', text: 'Put the pillow and the folded blanket back on the bed' },
        { emoji: '🧸', text: 'Sit my teddy on the pillow' },
        { emoji: '😊', text: 'Look at my nice, tidy bed' },
      ],
    },
    {
      title: 'Sweeping my room',
      steps: [
        { emoji: '🧸', text: 'Pick up my toys from the floor' },
        { emoji: '📦', text: 'Put my toys in the toy box' },
        { emoji: '🧹', text: 'Take the broom and sweep under my bed' },
        { emoji: '🟫', text: 'Sweep all the dust into a small pile' },
        { emoji: '🧹', text: 'Sweep the pile into the dustpan' },
        { emoji: '🗑️', text: 'Empty the dustpan into the bin' },
        { emoji: '🚪', text: 'Put the broom and dustpan back' },
        { emoji: '🙌', text: 'Wash my hands' },
        { emoji: '👩', text: 'Show Mom my clean room' },
      ],
    },
  ],
  myTurn: [
    'I clean my room on ___.',
    'First, I make my bed and ___.',
    'Then, I pick up my ___ and put them in ___.',
    'Next, I put my ___ on the shelf.',
    'After that, I sweep the ___.',
    'Finally, my room is ___!',
  ],
  tips: {
    look: 'Dọn phòng thật cùng bé, làm việc nào nói việc đó: cầm chổi nói "sweep the floor", gấp áo nói "fold my clothes".',
    sentence: 'Câu "I\'m …ing" là đang làm. Nhắc bé đừng bỏ "I\'m": nói "I\'m sweeping", không nói "I sweeping".',
    ask: 'Hỏi đúng ngày bé dọn phòng thật trong tuần và ai dọn cùng bé.',
    play: 'Có 2 quy trình: dọn giường và quét phòng. Sáng mai dọn giường thật, bé làm đến bước nào thì nói bước đó.',
    myTurn: 'Khuyến khích bé thêm chi tiết riêng: con gấu tên gì, sách để ở ngăn nào.',
  },
};
