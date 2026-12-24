// Grammar bank lesson: like + -ing, want to, would like to. Same format as be-and-ing-lesson.js.
export const LIKE_WANT_LESSON = [
  {
    title: 'Thích làm gì?',
    say: ['Nói mình **thích làm** một việc: sau **like, love, enjoy** thêm **ing** vào việc đó.'],
    table: [
      ['Thích một thứ', 'like', 'I **like** apples.'],
      ['Thích làm một việc', 'like + ing', 'I **like** swimm**ing**.'],
      ['Rất thích', 'love + ing', 'She **loves** danc**ing**.'],
    ],
    note: 'Bé cũng sẽ gặp **like to**: I like to swim. Câu này cũng đúng. Riêng **enjoy** thì luôn đi với **ing**.',
    check: { ask: 'My dad enjoys ___.', options: ['cooking', 'cook', 'cooks'], answer: 'cooking' },
  },
  {
    title: 'Muốn làm gì?',
    say: ['Nói mình **muốn làm** một việc: sau **want** là **to** rồi đến động từ giữ nguyên.'],
    table: [
      ['Muốn một thứ', 'want', 'I **want** a kite.'],
      ['Muốn làm một việc', 'want to', 'I **want to** fly a kite.'],
    ],
    pairs: [
      ['❌', 'I want play football.', 'thiếu **to**'],
      ['✅', 'I **want to play** football.', 'đúng rồi!'],
    ],
    check: { ask: 'We want ___ to the beach.', options: ['to go', 'go', 'going'], answer: 'to go' },
  },
  {
    title: 'Nói lịch sự: would like',
    say: ['**would like** cũng là **muốn**, nhưng lịch sự hơn want. Nói gọn là **’d like**.'],
    table: [
      ['Muốn một thứ', '’d like', '**I’d like** some juice, please.'],
      ['Muốn làm một việc', '’d like to', '**I’d like to** sail a boat.'],
      ['Mời', 'Would you like', '**Would you like** a biscuit? Yes, please.'],
    ],
    note: 'Ai cũng dùng **would like** giống nhau: she would like, không nói she would likes.',
    check: { ask: 'One day, I’d like ___ a mountain.', options: ['to climb', 'climbing', 'climb'], answer: 'to climb' },
  },
  {
    title: 'Coi chừng! like khác ’d like',
    say: ['Chỉ thêm ’d mà nghĩa đổi luôn:'],
    exceptions: [
      ['I like cakes.', '**thích**', 'lúc nào cũng thích ăn bánh'],
      ['I’d like a cake.', '**muốn**', 'bây giờ đang muốn một cái bánh'],
    ],
    check: { ask: 'Do you like milk? – Yes, I ___.', options: ['do', 'would', 'am'], answer: 'do' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Thích hay muốn?'],
    table: [
      ['Thích làm', 'like + ing', 'I like read**ing**.'],
      ['Muốn làm', 'want to', 'I want **to** read.'],
      ['Muốn làm (lịch sự)', '’d like to', 'I’d like **to** read.'],
    ],
  },
];

export const LIKE_WANT_GAME = [
  { ask: 'I want ___ a film.', options: ['to watch', 'watch', 'watching'], answer: 'to watch' },
  { ask: 'She enjoys ___ pictures.', options: ['drawing', 'draw', 'draws'], answer: 'drawing' },
  { ask: '___ you like some tea? – Yes, please.', options: ['Would', 'Are', 'Have'], answer: 'Would' },
  { ask: 'I’d like ___ in the sea.', options: ['to swim', 'swim', 'swims'], answer: 'to swim' },
  { ask: 'My cat ___ sleeping on my bed.', options: ['loves', 'love', 'loving'], answer: 'loves' },
  { ask: 'He ___ like to be a pirate.', options: ['would', 'is', 'has'], answer: 'would' },
];
