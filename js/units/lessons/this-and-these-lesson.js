// Grammar bank lesson: this, that, these, those. Same format as be-and-ing-lesson.js.
export const THIS_AND_THESE_LESSON = [
  {
    title: 'Gần hay xa?',
    say: ['Chỉ vào **một** thứ: ở **gần** tay mình là **this** (cái này), ở **xa** là **that** (cái kia).'],
    table: [
      ['👇 Gần', 'this', '**This** is my bag.'],
      ['👉 Xa', 'that', '**That** is your bag.'],
    ],
    check: { ask: 'Look at ___ plane in the sky!', options: ['that', 'this', 'these'], answer: 'that' },
  },
  {
    title: 'Một hay nhiều?',
    say: ['Có **từ hai** thứ trở lên thì đổi: this thành **these**, that thành **those**.'],
    table: [
      ['👇 Gần, **nhiều**', 'these', '**These** are my shoes.'],
      ['👉 Xa, **nhiều**', 'those', '**Those** are your shoes.'],
    ],
    note: 'Nghe kỹ nhé: **this** đọc ngắn, **these** đọc kéo dài.',
    check: { ask: '___ boots here are dirty.', options: ['These', 'This', 'That'], answer: 'These' },
  },
  {
    title: 'Coi chừng! Đi với is hay are?',
    say: ['Một thì **is**, nhiều thì **are**. Từ đứng sau cũng phải khớp.'],
    pairs: [
      ['❌', 'These is my socks.', 'nhiều thì **are**'],
      ['❌', 'This books are new.', 'this chỉ đi với **một** quyển'],
      ['✅', '**These** book**s are** new.', 'đúng rồi!'],
    ],
    check: { ask: 'Those ___ my friends.', options: ['are', 'is', 'am'], answer: 'are' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Hỏi hai câu: **gần hay xa? một hay nhiều?**'],
    table: [
      ['Gần', 'this / these', '**This** cap, **these** caps'],
      ['Xa', 'that / those', '**That** cap, **those** caps'],
    ],
  },
];

export const THIS_AND_THESE_GAME = [
  { ask: '___ is my pencil, here in my hand.', options: ['This', 'These', 'Those'], answer: 'This' },
  { ask: 'Can you see ___ birds up in the tree?', options: ['those', 'that', 'this'], answer: 'those' },
  { ask: '___ sweets are for you. Take one!', options: ['These', 'This', 'That'], answer: 'These' },
  { ask: 'That ___ our house, over there.', options: ['is', 'are'], answer: 'is' },
  { ask: 'These ___ my new boots.', options: ['are', 'is'], answer: 'are' },
];
