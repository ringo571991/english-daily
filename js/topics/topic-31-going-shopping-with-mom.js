// Topic 31 · Going Shopping with Mom (Stage 3). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 31,
  title: 'Going Shopping with Mom',
  icon: '🛒',
  sticker: '🛍️',
  words: [
    { emoji: '🏬', text: 'supermarket' },
    { emoji: '🥬', text: 'market' },
    { emoji: '🛒', text: 'shopping cart' },
    { emoji: '🧺', text: 'basket' },
    { emoji: '📝', text: 'shopping list' },
    { emoji: '👛', text: 'purse' },
    { emoji: '💵', text: 'money' },
    { emoji: '🧾', text: 'receipt' },
    { emoji: '🥛', text: 'a bottle of milk' },
    { emoji: '🍞', text: 'a loaf of bread' },
    { emoji: '🥚', text: 'eggs' },
    { emoji: '🍎', text: 'apples' },
    { emoji: '🍬', text: 'sweets' },
  ],
  sentences: [
    {
      before: "I'd like", after: ', please.',
      options: [{ emoji: '🍎', text: 'some apples' }, { emoji: '🍌', text: 'some bananas' }, { emoji: '🥛', text: 'a bottle of milk' }, { emoji: '🍞', text: 'a loaf of bread' }, { emoji: '🥚', text: 'ten eggs' }],
    },
    {
      before: 'How much is', after: '?',
      options: [{ emoji: '🍉', text: 'the watermelon' }, { emoji: '🍞', text: 'the bread' }, { emoji: '🧸', text: 'this teddy bear' }, { emoji: '🧃', text: 'the juice' }],
    },
    {
      before: 'Yesterday, Mom and I went to', after: '.',
      options: [{ emoji: '🏬', text: 'the supermarket' }, { emoji: '🥬', text: 'the market' }, { emoji: '🏪', text: 'the shop near my house' }, { emoji: '📚', text: 'the bookshop' }],
    },
    {
      before: 'We bought', after: '.',
      options: [{ emoji: '🥛', text: 'some milk' }, { emoji: '🍎', text: 'some apples' }, { emoji: '🐟', text: 'some fish' }, { emoji: '🍚', text: 'a bag of rice' }],
    },
    {
      before: 'The watermelon is', after: 'than the apple.',
      options: [{ emoji: '🐘', text: 'bigger' }, { emoji: '🏋️', text: 'heavier' }, { emoji: '💰', text: 'more expensive' }],
    },
    {
      before: 'Mom paid with', after: '.',
      options: [{ emoji: '💵', text: 'cash' }, { emoji: '💳', text: 'her card' }, { emoji: '📱', text: 'her phone' }],
    },
  ],
  questions: [
    { ask: 'Where did you go shopping last weekend?', answer: 'I went to … with Mom.' },
    { ask: 'What did you buy?', answer: 'We bought … and …' },
    { ask: 'What would you like from the supermarket?', answer: "I'd like …, please." },
    { ask: 'How do you ask about the price?', answer: 'How much is …?' },
    { ask: 'Which is bigger, a watermelon or an apple?', answer: 'A … is bigger.' },
    { ask: 'How did Mom pay?', answer: 'She paid with …' },
  ],
  orders: [
    {
      title: 'At the supermarket with Mom',
      steps: [
        { emoji: '📝', text: 'Write a shopping list with Mom' },
        { emoji: '🛵', text: 'Go to the supermarket by motorbike' },
        { emoji: '🛒', text: 'Get a shopping cart' },
        { emoji: '🍎', text: 'Put the food on our list into the cart' },
        { emoji: '✅', text: 'Check the list one more time' },
        { emoji: '🚶', text: 'Wait in line at the checkout' },
        { emoji: '📦', text: 'Put the food on the counter' },
        { emoji: '🧾', text: 'Pay and take the receipt' },
        { emoji: '🛍️', text: 'Then put the food into our bags' },
        { emoji: '🧊', text: 'Go home and put the milk in the fridge' },
      ],
    },
  ],
  myTurn: [
    'Last weekend, I went shopping with ___.',
    'We went to ___.',
    'First, we bought ___ and ___.',
    'Then, I said: "I\'d like ___, please."',
    'After that, Mom paid with ___.',
    'Finally, we went home by ___.',
  ],
  tips: {
    look: 'Đi siêu thị thật thì cho bé cầm danh sách và đọc tên từng món bằng tiếng Anh. "a bottle of milk" là một chai sữa, "a loaf of bread" là một ổ bánh mì.',
    sentence: '"I\'d like…" là cách nói lịch sự của "I want". "We bought…" là quá khứ của "buy", dùng khi kể chuyện đã đi mua.',
    ask: 'Mẹ đóng vai người bán hàng, bé hỏi "How much is it?". Mẹ trả lời bằng số tiếng Anh nhỏ như "Ten thousand dong." để bé luyện số.',
    play: 'Xếp xong, cho bé kể lại bằng quá khứ: "First, we wrote a list. Then, we went to the supermarket…".',
    myTurn: 'So sánh hai món đồ thật trong giỏ: "The watermelon is bigger than the apple." Bé nhớ thêm -er cho từ ngắn, "more" cho từ dài.',
  },
};
