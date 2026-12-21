// Topic 47 · My Dream House (Stage 3). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 47,
  title: 'My Dream House',
  icon: '🏡',
  sticker: '🔑',
  words: [
    { emoji: '🛏️', text: 'bedroom' },
    { emoji: '🍳', text: 'kitchen' },
    { emoji: '🛁', text: 'bathroom' },
    { emoji: '🛋️', text: 'living room' },
    { emoji: '🌷', text: 'garden' },
    { emoji: '🏊', text: 'swimming pool' },
    { emoji: '🧸', text: 'playroom' },
    { emoji: '🌳', text: 'treehouse' },
    { emoji: '🚪', text: 'door' },
    { emoji: '🪟', text: 'window' },
    { emoji: '🏠', text: 'roof' },
    { emoji: '📚', text: 'bookshelf' },
    { emoji: '🪞', text: 'mirror' },
    { emoji: '💡', text: 'lamp' },
  ],
  sentences: [
    {
      before: 'My dream house has', after: '.',
      options: [{ emoji: '🏊', text: 'a swimming pool' }, { emoji: '🌳', text: 'a treehouse' }, { emoji: '🌷', text: 'a big garden' }, { emoji: '🧸', text: 'a playroom' }, { emoji: '🎬', text: 'a cinema room' }],
    },
    {
      before: 'There are', after: 'in my dream house.',
      options: [{ emoji: '🛏️', text: 'five bedrooms' }, { emoji: '🛁', text: 'three bathrooms' }, { emoji: '🪟', text: 'lots of windows' }, { emoji: '🐱', text: 'two cats' }],
    },
    {
      before: 'In my bedroom, there is', after: '.',
      options: [{ emoji: '🛏️', text: 'a pink bed' }, { emoji: '🧸', text: 'a big teddy bear' }, { emoji: '📚', text: 'a bookshelf' }, { emoji: '🪞', text: 'a big mirror' }, { emoji: '💡', text: 'a star lamp' }],
    },
    {
      before: 'My cat sleeps', after: '.',
      options: [{ emoji: '🛋️', text: 'on the sofa' }, { emoji: '🛏️', text: 'under my bed' }, { emoji: '🧺', text: 'in a basket' }, { emoji: '🪟', text: 'next to the window' }],
    },
    {
      before: 'My dream house is', after: 'than my house now.',
      options: [{ emoji: '🏰', text: 'bigger' }, { emoji: '🏢', text: 'taller' }, { emoji: '🌈', text: 'more colorful' }, { emoji: '✨', text: 'prettier' }],
    },
    {
      before: 'My dream house is', after: '.',
      options: [{ emoji: '🏖️', text: 'near the beach' }, { emoji: '⛰️', text: 'in the mountains' }, { emoji: '🏙️', text: 'in the city' }, { emoji: '🌲', text: 'in the forest' }, { emoji: '🏞️', text: 'next to a lake' }],
    },
  ],
  questions: [
    { ask: 'Where is your dream house?', answer: 'My dream house is …' },
    { ask: 'How many bedrooms are there?', answer: 'There are … bedrooms.' },
    { ask: 'What is in your bedroom?', answer: 'In my bedroom, there is …' },
    { ask: 'Is there a garden?', answer: 'Yes, there is. There is … in the garden.' },
    { ask: 'Is your dream house bigger than your house now?', answer: 'Yes, it is. It is … than my house now.' },
    { ask: 'What is your favorite room?', answer: 'My favorite room is the … because …' },
  ],
  orders: [
    {
      title: 'Drawing my dream house',
      steps: [
        { emoji: '📄', text: 'Get a big piece of paper' },
        { emoji: '⬜', text: 'Draw a big square for the house' },
        { emoji: '🔺', text: 'Draw a triangle on top for the roof' },
        { emoji: '🚪', text: 'Draw a door in the middle of the square' },
        { emoji: '🪟', text: 'Draw two windows next to the door' },
        { emoji: '🌳', text: 'Then draw a tree and the sun next to the house' },
        { emoji: '🖍️', text: 'Color everything with my crayons' },
        { emoji: '✏️', text: 'After coloring, write "My Dream House" at the top' },
        { emoji: '👨‍👩‍👧', text: 'Finally, show my picture to Mom and Dad' },
      ],
    },
  ],
  myTurn: [
    'My dream house is ___.',
    'It has ___ bedrooms and ___.',
    'There is a ___ in the garden.',
    'My bedroom is next to ___.',
    'My dream house is bigger than ___.',
    'My favorite room is ___ because ___.',
  ],
  tips: {
    look: 'Đi quanh nhà, chỉ từng phòng hỏi "What room is this?". Bé trả lời "It\'s the kitchen".',
    sentence: '"There is" đi với một thứ (a bed), "There are" đi với nhiều thứ (five bedrooms). Đây là lỗi bé hay gặp.',
    ask: 'Giới từ chỉ chỗ: on (trên), under (dưới), in (trong), next to (bên cạnh). Giấu đồ chơi rồi hỏi "Where is it?".',
    play: 'Làm thật hoạt động vẽ nhà: bố mẹ đọc từng bước bằng tiếng Anh, bé vẽ theo.',
    myTurn: 'Cho bé vẽ ngôi nhà mơ ước rồi giới thiệu như hướng dẫn viên: "This is my bedroom. There is…".',
  },
};
