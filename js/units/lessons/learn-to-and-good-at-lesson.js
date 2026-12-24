// Grammar bank lesson for the Hippo contest: learn to, how to, good at + -ing, enjoy + -ing. Same format as be-and-ing-lesson.js.
export const LEARN_TO_LESSON = [
  {
    title: 'learn to: học làm gì',
    say: ['Học **làm một việc** thì dùng **learn to** + động từ **giữ nguyên**.'],
    formula: ['I am learning', 'to', 'swim'],
    formulaLabels: ['tớ đang học', 'nhớ có to', 'động từ giữ nguyên'],
    check: { ask: 'My sister is learning ___ a bike.', options: ['to ride', 'ride', 'rides'], answer: 'to ride' },
  },
  {
    title: 'how to: cách làm',
    say: ['**how to** + động từ nghĩa là **cách làm** việc đó.'],
    table: [
      ['Biết cách làm', 'know how to', 'I **know how to** make a sandwich.'],
      ['Dạy cách làm', 'teach … how to', 'Dad is **teaching me how to** fish.'],
    ],
    check: { ask: 'Can you teach me how ___ a robot?', options: ['to draw', 'draw', 'drawing'], answer: 'to draw' },
  },
  {
    title: 'good at: giỏi việc gì',
    say: ['Sau **good at**, động từ phải thêm **ing**. Môn học và môn thể thao thì để nguyên.'],
    table: [
      ['Giỏi **làm gì**', 'good at + -ing', 'She’s **good at singing**.'],
      ['Giỏi **môn gì**', 'good at + môn', 'He’s **good at maths**.'],
    ],
    note: 'Tiếng Việt nói “giỏi hát”, tiếng Anh nhớ có **at**: good **at** singing.',
    check: { ask: 'Tom is good at ___.', options: ['running', 'runs', 'to run'], answer: 'running' },
  },
  {
    title: 'enjoy: thích làm gì',
    say: ['**enjoy** luôn đi với **ing**. Còn **can’t wait** (háo hức, chờ không nổi) đi với **to**.'],
    table: [
      ['Rất thích làm', 'enjoy + -ing', 'We **enjoy playing** in the sand.'],
      ['Háo hức muốn làm', 'can’t wait to', 'I **can’t wait to see** the sea!'],
    ],
    check: { ask: 'My cousins enjoy ___ in the pool.', options: ['swimming', 'swim', 'to swim'], answer: 'swimming' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Bé học thuộc hai nhóm: nhóm có **to** và nhóm có **ing**.'],
    table: [
      ['Nhóm **to**', 'want, learn, need', 'I want **to go**. I need **to sleep**.'],
      ['Nhóm **to**', 'how, can’t wait', 'I know how **to cook**.'],
      ['Nhóm **-ing**', 'enjoy, good at', 'I enjoy **reading**. I’m good at **drawing**.'],
    ],
    note: '**like** và **love** đi với cách nào cũng được: I like **swimming**, I like **to swim**.',
  },
];

export const LEARN_TO_GAME = [
  { ask: 'I want to learn ___ the guitar.', options: ['to play', 'play', 'plays'], answer: 'to play' },
  { ask: 'Grandma is good at ___ cakes.', options: ['making', 'make', 'to make'], answer: 'making' },
  { ask: 'Do you know how ___ a kite?', options: ['to fly', 'fly', 'flying'], answer: 'to fly' },
  { ask: 'I enjoy ___ time with my grandparents.', options: ['spending', 'spend', 'to spend'], answer: 'spending' },
  { ask: 'My brother is good ___ football.', options: ['at', 'in', 'on'], answer: 'at' },
  { ask: 'I can’t wait ___ my birthday present!', options: ['to open', 'open', 'opening'], answer: 'to open' },
];
