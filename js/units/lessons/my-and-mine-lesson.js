// Grammar bank lesson: 's, my / your / his / her, mine / yours, me / him / them.
// Same format as be-and-ing-lesson.js.
export const MY_AND_MINE_LESSON = [
  {
    title: 'Của ai? Thêm ’s',
    say: ['Tiếng Việt nói “chị **của Jane**”. Tiếng Anh nói ngược lại: tên người trước, thêm **’s**, rồi mới đến thứ của người đó.'],
    formula: ['Jane', '’s', 'sister'],
    formulaLabels: ['Jane', 'của', 'chị'],
    note: 'Từ chỉ nhiều người đã có s ở cuối thì chỉ thêm dấu **’**: my parent**s’** car.',
    check: { ask: 'Quyển sách của Tom →', options: ['Tom’s book', 'book’s Tom', 'Tom book'], answer: 'Tom’s book' },
  },
  {
    title: 'my, your, his, her…',
    say: ['Không nói tên thì dùng những từ này, đứng ngay **trước** đồ vật:'],
    table: [
      ['I · You', 'my · your', '**I** love **my** cat.'],
      ['He · She · It', 'his · her · its', '**She** is reading **her** book.'],
      ['We · They', 'our · their', '**They** are washing **their** car.'],
    ],
    note: 'Nhìn **người chủ**: của con trai là **his**, của con gái là **her**, dù đồ vật là gì.',
    check: { ask: 'Ben is wearing ___ new hat.', options: ['his', 'her', 'he'], answer: 'his' },
  },
  {
    title: 'mine, yours: không cần nhắc lại',
    say: ['Đã biết đang nói đồ vật nào rồi thì nói gọn: **của tớ**, **của bạn**.'],
    table: [
      ['my bag', 'mine', 'This bag is **mine**.'],
      ['your bag', 'yours', 'That bag is **yours**.'],
      ['his · her bag', 'his · hers', 'The red bag is **hers**.'],
      ['our · their bag', 'ours · theirs', 'The big bag is **theirs**.'],
    ],
    note: 'Hỏi “của ai?” thì dùng **Whose**: **Whose** is this bag? – It’s mine.',
    check: { ask: 'Whose kite is this? – It’s ___.', options: ['mine', 'my', 'me'], answer: 'mine' },
  },
  {
    title: 'me, him, her, us, them',
    say: ['Người **làm** việc đứng trước động từ: I, he, she… Người đứng **sau động từ** thì phải đổi:'],
    table: [
      ['I → · You →', 'me · you', 'Mum is helping **me**.'],
      ['He → · She → · It →', 'him · her · it', 'I can see **him**.'],
      ['We → · They →', 'us · them', 'Give **them** some water.'],
    ],
    note: 'Sau **with, for, to, at** cũng vậy: Come with **me**. This is for **him**.',
    check: { ask: 'Where are my socks? I can’t find ___.', options: ['them', 'they', 'their'], answer: 'them' },
  },
  {
    title: 'Coi chừng! Dễ viết nhầm',
    say: ['Nghe giống nhau nhưng viết khác nhau:'],
    exceptions: [
      ['its', '**của** nó', 'The dog is eating **its** dinner.'],
      ['it’s', 'nó **là**', '**It’s** a big dog. (it is)'],
      ['their', '**của** họ', '**Their** house is old.'],
      ['they’re', 'họ **là**', '**They’re** my friends. (they are)'],
    ],
    check: { ask: 'The cat is washing ___ face.', options: ['its', 'it’s', 'it'], answer: 'its' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Trước đồ vật, đứng một mình, hay sau động từ?'],
    table: [
      ['Trước đồ vật', 'my · her · their', 'It’s **my** ball.'],
      ['Đứng một mình', 'mine · hers · theirs', 'It’s **mine**.'],
      ['Sau động từ', 'me · her · them', 'Help **me**!'],
      ['Có tên người', '’s', 'It’s **Tom’s** ball.'],
    ],
  },
];

export const MY_AND_MINE_GAME = [
  { ask: 'Anna is riding ___ bike.', options: ['her', 'his', 'she'], answer: 'her' },
  { ask: 'We love ___ school.', options: ['our', 'us', 'we'], answer: 'our' },
  { ask: 'This is my pen and that pen is ___.', options: ['yours', 'your', 'you'], answer: 'yours' },
  { ask: 'My uncle is funny. I like ___.', options: ['him', 'he', 'his'], answer: 'him' },
  { ask: '___ is this coat? – It’s Dad’s.', options: ['Whose', 'Who', 'Where'], answer: 'Whose' },
  { ask: 'Em gái của Sam →', options: ['Sam’s sister', 'sister’s Sam', 'Sam sister'], answer: 'Sam’s sister' },
];
