// Grammar bank lesson: joining with who, which, where. Same format as be-and-ing-lesson.js.
export const WHO_WHICH_WHERE_LESSON = [
  {
    title: 'Nói rõ là ai, cái nào',
    say: ['Muốn nói rõ người, đồ vật hay nơi nào, bé nối thêm một đoạn, giống chữ “**mà**” trong tiếng Việt.'],
    table: [
      ['**Người**', 'who', 'She’s the nurse **who** helped me.'],
      ['**Đồ vật, con vật**', 'which', 'This is the bike **which** I like.'],
      ['**Nơi chốn**', 'where', 'That’s the shop **where** I bought it.'],
    ],
    check: { ask: 'A doctor is a person ___ helps sick people.', options: ['who', 'which', 'where'], answer: 'who' },
  },
  {
    title: 'Nhìn từ đứng ngay trước',
    say: ['Chọn who, which hay where là do **từ đứng ngay trước** nó:'],
    table: [
      ['the **man** …', 'who', 'the **man who** drives the bus'],
      ['the **animal** …', 'which', 'the **animal which** has got a long neck'],
      ['the **park** …', 'where', 'the **park where** we play'],
    ],
    note: 'Nơi chốn dùng **where** khi có người làm gì **ở đó**: the park where **we play**. Còn nói về chính nơi đó thì dùng **which**: the shop **which** sells sweets. Bé cũng sẽ gặp **that**, dùng cho cả người và đồ vật.',
    check: { ask: 'A library is a place ___ you can read books.', options: ['where', 'who', 'which'], answer: 'where' },
  },
  {
    title: 'Coi chừng! Đừng nhắc lại hai lần',
    say: ['**who, which** đã thay cho người và vật rồi, không thêm he, she, it nữa.'],
    pairs: [
      ['❌', 'the girl who she sings well', 'thừa **she**'],
      ['✅', 'the girl **who sings** well', 'đúng rồi!'],
      ['❌', 'the dog which it is barking', 'thừa **it**'],
      ['✅', 'the dog **which is** barking', 'đúng rồi!'],
    ],
    check: { ask: 'He’s the clown who ___ funny.', options: ['is', 'he is', 'are'], answer: 'is' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Từ đứng trước là gì?'],
    table: [
      ['Người', 'who', 'the boy **who** is running'],
      ['Đồ vật, con vật', 'which', 'the cake **which** I made'],
      ['Nơi chốn (ai làm gì ở đó)', 'where', 'the house **where** I live'],
    ],
  },
];

export const WHO_WHICH_WHERE_GAME = [
  { ask: 'She’s the girl ___ won the game.', options: ['who', 'which', 'where'], answer: 'who' },
  { ask: 'This is the café ___ we had lunch.', options: ['where', 'who', 'which'], answer: 'where' },
  { ask: 'A parrot is a bird ___ can talk.', options: ['which', 'who', 'where'], answer: 'which' },
  { ask: 'A farmer is a person ___ works on a farm.', options: ['who', 'where', 'which'], answer: 'who' },
  { ask: 'That’s the bus ___ goes to school.', options: ['which', 'where', 'who'], answer: 'which' },
];
