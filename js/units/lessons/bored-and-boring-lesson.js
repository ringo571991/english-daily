// Grammar bank lesson for the Hippo contest: bored / boring and other -ed / -ing pairs. Same format as be-and-ing-lesson.js.
export const BORED_LESSON = [
  {
    title: 'bored hay boring?',
    say: ['Hai từ gần giống nhau. **-ed** là người đó **cảm thấy** thế nào. **-ing** là người, đồ vật hay việc **làm cho** mình thấy như vậy.'],
    table: [
      ['😒 Mình thấy chán', 'bored', 'I’m **bored**.'],
      ['📺 Phim làm mình chán', 'boring', 'This film is **boring**.'],
    ],
    check: { ask: 'This game is ___. I don’t want to play it.', options: ['boring', 'bored'], answer: 'boring' },
  },
  {
    title: 'Các cặp hay gặp',
    say: ['Cặp nào cũng theo quy tắc đó.'],
    table: [
      ['Háo hức · làm háo hức', 'excited · exciting', 'I’m **excited**. The party is **exciting**.'],
      ['Thích thú · thú vị', 'interested · interesting', 'I’m **interested** in stars. Stars are **interesting**.'],
      ['Mệt · làm mệt', 'tired · tiring', 'We’re **tired**. Running is **tiring**.'],
      ['Ngạc nhiên · gây ngạc nhiên', 'surprised · surprising', 'She’s **surprised**. The news is **surprising**.'],
    ],
    check: { ask: 'It’s my birthday tomorrow. I’m so ___!', options: ['excited', 'exciting'], answer: 'excited' },
  },
  {
    title: 'Nói nhầm là buồn cười lắm!',
    say: ['Muốn nói “con chán quá” mà dùng nhầm từ thì thành ra tự chê mình.'],
    pairs: [
      ['✅', 'I’m **bored**.', 'con thấy chán'],
      ['😅', 'I’m boring.', 'con là người tẻ nhạt!'],
      ['✅', 'My teacher is **interesting**.', 'thầy cô dạy hay, làm mình thấy thú vị'],
    ],
    check: { ask: 'I’m ___. Can we play a game, Mum?', options: ['bored', 'boring'], answer: 'bored' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Hỏi mình: đây là **cảm giác của ai**, hay là **thứ làm mình thấy thế**?'],
    table: [
      ['Cảm giác', '-ed', 'I’m **bored**. He’s **excited**. We’re **tired**.'],
      ['Thứ gây ra', '-ing', 'a **boring** film, an **exciting** game'],
    ],
  },
];

export const BORED_GAME = [
  { ask: 'I like this book about planets. It’s very ___.', options: ['interesting', 'interested'], answer: 'interesting' },
  { ask: 'The children are ___. There’s nothing to do.', options: ['bored', 'boring'], answer: 'bored' },
  { ask: 'Wow! That was an ___ football match!', options: ['exciting', 'excited'], answer: 'exciting' },
  { ask: 'Dad worked all day. He’s very ___.', options: ['tired', 'tiring'], answer: 'tired' },
  { ask: 'Ben was ___ to see a monkey in his garden.', options: ['surprised', 'surprising'], answer: 'surprised' },
  { ask: 'We were ___ about our trip to the zoo.', options: ['excited', 'exciting'], answer: 'excited' },
];
