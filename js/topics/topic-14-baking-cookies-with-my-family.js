// Topic 14 · Baking Cookies with My Family (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 14,
  title: 'Baking Cookies with My Family',
  icon: '🍪',
  sticker: '🧁',
  words: [
    { emoji: '🌾', text: 'flour' },
    { emoji: '🍬', text: 'sugar' },
    { emoji: '🧈', text: 'butter' },
    { emoji: '🥚', text: 'eggs' },
    { emoji: '🍫', text: 'chocolate' },
    { emoji: '🥛', text: 'milk' },
    { emoji: '🥣', text: 'bowl' },
    { emoji: '🥄', text: 'spoon' },
    { emoji: '⭐', text: 'cookie cutter' },
    { emoji: '♨️', text: 'oven' },
    { emoji: '🧤', text: 'oven gloves' },
    { emoji: '⏲️', text: 'timer' },
    { emoji: '🍪', text: 'cookies' },
  ],
  sentences: [
    {
      before: "We're baking cookies with", after: '.',
      options: [{ emoji: '👩', text: 'Mom' }, { emoji: '👨', text: 'Dad' }, { emoji: '👵', text: 'Grandma' }, { emoji: '👧', text: 'my little sister' }],
    },
    {
      before: "I'm", after: '.',
      options: [{ emoji: '🥄', text: 'mixing the butter and sugar' }, { emoji: '🥚', text: 'cracking the eggs' }, { emoji: '🌾', text: 'adding the flour' }, { emoji: '⭐', text: 'cutting out star shapes' }],
    },
    {
      before: 'We need some', after: 'for the cookies.',
      options: [{ emoji: '🌾', text: 'flour' }, { emoji: '🍬', text: 'sugar' }, { emoji: '🧈', text: 'butter' }, { emoji: '🥚', text: 'eggs' }, { emoji: '🍫', text: 'chocolate' }],
    },
    {
      before: 'I like', after: 'cookies.',
      options: [{ emoji: '🍫', text: 'chocolate' }, { emoji: '🧈', text: 'butter' }, { emoji: '⭐', text: 'star' }, { emoji: '❤️', text: 'heart' }],
    },
    {
      before: 'The cookies are', after: '.',
      options: [{ emoji: '♨️', text: 'in the oven' }, { emoji: '🥵', text: 'very hot' }, { emoji: '😋', text: 'yummy' }, { emoji: '🍽️', text: 'on the plate' }],
    },
    {
      before: "Let's", after: '.',
      options: [{ emoji: '🥛', text: 'have cookies and milk' }, { emoji: '🎁', text: 'give some cookies to Grandma' }, { emoji: '👧', text: 'share the cookies with my little sister' }, { emoji: '🧽', text: 'clean the table' }],
    },
  ],
  questions: [
    { ask: 'Who are you baking with?', answer: "I'm baking with …" },
    { ask: 'What do you need for cookies?', answer: 'We need …, … and …' },
    { ask: 'What are you doing now?', answer: "I'm …" },
    { ask: 'What shape are your cookies?', answer: "They're … (stars / hearts / circles)." },
    { ask: 'Who uses the oven?', answer: "Dad uses the oven. I can't touch it." },
    { ask: 'Who do you give the cookies to?', answer: 'I give some cookies to …' },
  ],
  orders: [
    {
      title: 'Baking cookies, step by step',
      steps: [
        { emoji: '🙌', text: 'Wash my hands first' },
        { emoji: '🥣', text: 'Mix the butter and sugar in a big bowl' },
        { emoji: '🥚', text: 'Crack an egg into the bowl and mix again' },
        { emoji: '🌾', text: 'Add the flour and make a dough' },
        { emoji: '⭐', text: 'Roll out the dough and cut out star shapes' },
        { emoji: '🍪', text: 'Put the cookies on a baking tray' },
        { emoji: '♨️', text: 'Ask Dad to put the tray in the hot oven' },
        { emoji: '⏲️', text: 'Wait for fifteen minutes' },
        { emoji: '🧤', text: 'Ask Dad to take the tray out with oven gloves' },
        { emoji: '😋', text: 'Let the cookies cool down and eat them' },
      ],
    },
  ],
  myTurn: [
    "We're baking cookies with ___.",
    'First, we mix ___ and ___.',
    'Then, I ___.',
    'Next, Dad puts the tray in the ___.',
    'My cookies are shaped like ___.',
    'Finally, we eat the cookies with ___.',
  ],
  tips: {
    look: '"flour" (bột mì) và "flower" (bông hoa) đọc giống hệt nhau, chỉ khác chữ viết. "oven gloves" là găng tay nhấc đồ nóng.',
    sentence: '"We\'re" là "We are". Nhắc bé nói đủ "We\'re baking", không nói "We baking".',
    ask: 'Hỏi về hình bánh "What shape…?" để bé ôn star, heart, circle, square.',
    play: 'Nếu nhà có lò nướng, làm một mẻ bánh thật vào cuối tuần. Người lớn luôn là người đưa khay vào và lấy ra khỏi lò.',
  },
};
