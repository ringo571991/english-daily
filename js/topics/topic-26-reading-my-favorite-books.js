// Topic 26 · Reading My Favorite Books (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 26,
  title: 'Reading My Favorite Books',
  icon: '📖',
  sticker: '📚',
  words: [
    { emoji: '📕', text: 'storybook' },
    { emoji: '📚', text: 'bookshelf' },
    { emoji: '🔖', text: 'bookmark' },
    { emoji: '📄', text: 'page' },
    { emoji: '🖼️', text: 'pictures' },
    { emoji: '🏛️', text: 'library' },
    { emoji: '💡', text: 'reading lamp' },
    { emoji: '🛋️', text: 'sofa' },
    { emoji: '👸', text: 'princess' },
    { emoji: '🐉', text: 'dragon' },
    { emoji: '🧚', text: 'fairy' },
    { emoji: '🦸', text: 'superhero' },
    { emoji: '🌙', text: 'bedtime story' },
  ],
  sentences: [
    {
      before: 'I like reading books about', after: '.',
      options: [{ emoji: '🐉', text: 'dragons' }, { emoji: '👸', text: 'princesses' }, { emoji: '🦖', text: 'dinosaurs' }, { emoji: '🐾', text: 'animals' }, { emoji: '🚀', text: 'space' }],
    },
    {
      before: 'I read books', after: '.',
      options: [{ emoji: '🛏️', text: 'in bed' }, { emoji: '🛋️', text: 'on the sofa' }, { emoji: '🏛️', text: 'at the library' }, { emoji: '🏫', text: 'at school' }],
    },
    {
      before: 'My favorite book is about', after: '.',
      options: [{ emoji: '🐰', text: 'a little rabbit' }, { emoji: '🧚', text: 'a fairy' }, { emoji: '🦸', text: 'a superhero' }, { emoji: '🐉', text: 'a big dragon' }],
    },
    {
      before: "I'm reading a book with", after: '.',
      options: [{ emoji: '👩', text: 'Mom' }, { emoji: '👨', text: 'Dad' }, { emoji: '👧', text: 'my little sister' }, { emoji: '👵', text: 'my grandma' }],
    },
    {
      before: 'There are lots of', after: 'in my book.',
      options: [{ emoji: '🖼️', text: 'pictures' }, { emoji: '🐾', text: 'animals' }, { emoji: '🌈', text: 'colors' }, { emoji: '📄', text: 'pages' }],
    },
    {
      before: 'I can read', after: '.',
      options: [{ emoji: '🙋', text: 'by myself' }, { emoji: '🔤', text: 'English words' }, { emoji: '📕', text: 'a short story' }],
    },
  ],
  questions: [
    { ask: "What's your favorite book?", answer: 'My favorite book is …' },
    { ask: 'What is it about?', answer: 'It is about …' },
    { ask: 'Where do you like reading?', answer: 'I like reading …' },
    { ask: 'Who reads with you?', answer: '… reads with me.' },
    { ask: 'Are there pictures in your book?', answer: 'Yes, there are. There are lots of …' },
    { ask: 'Can you read English books by yourself?', answer: 'Yes, I can. / Not yet, but I can read …' },
  ],
  orders: [
    {
      title: 'Borrowing a book from the library',
      steps: [
        { emoji: '🏛️', text: 'Go to the library' },
        { emoji: '📚', text: 'Look at the books on the shelf' },
        { emoji: '📕', text: 'Choose a book I like' },
        { emoji: '🧑', text: 'Take the book to the librarian' },
        { emoji: '🎒', text: 'Put the book in my bag and take it home' },
        { emoji: '🛋️', text: 'Sit on the sofa and open the book' },
        { emoji: '🖼️', text: 'Read the story and look at the pictures' },
        { emoji: '🔖', text: 'Put in a bookmark when I stop' },
        { emoji: '📖', text: 'Read the book again the next day and finish it' },
        { emoji: '↩️', text: 'Take the book back to the library' },
      ],
    },
  ],
  myTurn: [
    'My favorite book is ___.',
    'It is about ___.',
    'I like it because ___.',
    'I read books ___ with ___.',
    'First, I open the book. Then, I ___.',
  ],
  tips: {
    look: 'Chỉ vào đúng đồ vật trong nhà: giá sách, đánh dấu trang, đèn đọc sách. Cho bé tự cầm sách và gọi tên từng thứ.',
    sentence: '"I\'m reading…" là hiện tại tiếp diễn: nói khi đang đọc ngay lúc đó. Lúc hai mẹ con đang đọc thì hỏi "What are you doing?" để bé trả lời.',
    ask: 'Hỏi về cuốn sách thật bé vừa đọc. Bé chỉ cần nói "It is about a rabbit" là đủ, chưa cần kể cả câu chuyện.',
    play: 'Mỗi tối đọc xong, cho bé kể lại 2–3 câu: "First… Then… In the end…". Đây là bước đệm kể chuyện cho Movers.',
    myTurn: 'Câu "I like it because…" khó nhất. Gợi ý cho bé: "because it is funny / because I like dragons".',
  },
};
