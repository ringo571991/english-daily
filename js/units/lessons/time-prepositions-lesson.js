// Grammar bank lesson: in, on, at with time. Same format as be-and-ing-lesson.js.
export const TIME_LESSON = [
  {
    title: 'at, on, in',
    say: ['Tiếng Việt nói “**lúc** 7 giờ, **vào** thứ Hai, **vào** tháng Năm”. Tiếng Anh có ba từ, từ **nhỏ** đến **lớn**:'],
    table: [
      ['**Giờ**', 'at', 'I get up **at** seven o’clock.'],
      ['**Ngày, thứ**', 'on', 'I play football **on** Monday.'],
      ['**Tháng, mùa, năm**', 'in', 'My birthday is **in** May.'],
    ],
    check: { ask: 'School starts ___ eight o’clock.', options: ['at', 'on', 'in'], answer: 'at' },
  },
  {
    title: 'Buổi trong ngày',
    say: ['Buổi sáng, chiều, tối dùng **in the**. Riêng ban đêm là **at night**.'],
    table: [
      ['Buổi sáng', 'in the', '**in the** morning'],
      ['Buổi chiều', 'in the', '**in the** afternoon'],
      ['Buổi tối', 'in the', '**in the** evening'],
      ['Ban đêm', 'at', '**at** night'],
    ],
    check: { ask: 'Bats fly ___ night.', options: ['at', 'on', 'in'], answer: 'at' },
  },
  {
    title: 'Coi chừng! Dễ nhầm',
    say: ['Có thêm một từ là đổi ngay:'],
    exceptions: [
      ['in the morning', '**on** Sunday morning', 'có **tên thứ** thì dùng on'],
      ['on Mondays', 'thứ Hai **nào cũng vậy**', 'thêm **s** là tuần nào cũng làm'],
      ['cuối tuần', '**at** the weekend', 'người Anh dùng at'],
    ],
    check: { ask: 'We go swimming ___ Friday afternoon.', options: ['on', 'in', 'at'], answer: 'on' },
  },
  {
    title: 'Khi nào thì bỏ hết?',
    say: ['Trước **today, yesterday, tomorrow, every, last, next** thì **không** dùng at, on, in.'],
    pairs: [
      ['❌', 'I saw him on yesterday.', 'bỏ **on**'],
      ['✅', 'I saw him **yesterday**.', 'đúng rồi!'],
      ['❌', 'We went there in last week.', 'bỏ **in**'],
      ['✅', 'We went there **last week**.', 'đúng rồi!'],
    ],
    check: { ask: 'Câu nào đúng?', options: ['I swim every Sunday.', 'I swim on every Sunday.', 'I swim in every Sunday.'], answer: 'I swim every Sunday.' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Giờ, ngày hay tháng?'],
    table: [
      ['Giờ · ban đêm', 'at', '**at** six, **at** night'],
      ['Ngày · thứ', 'on', '**on** Tuesday, **on** my birthday'],
      ['Tháng · mùa · buổi', 'in', '**in** June, **in** summer, **in the** evening'],
    ],
  },
];

export const TIME_GAME = [
  { ask: 'I have a piano lesson ___ Tuesday.', options: ['on', 'at', 'in'], answer: 'on' },
  { ask: 'We have dinner ___ seven o’clock.', options: ['at', 'on', 'in'], answer: 'at' },
  { ask: 'It’s very hot ___ July.', options: ['in', 'on', 'at'], answer: 'in' },
  { ask: 'I do my homework ___ the evening.', options: ['in', 'on', 'at'], answer: 'in' },
  { ask: 'The stars come out ___ night.', options: ['at', 'on', 'in'], answer: 'at' },
  { ask: 'Câu nào đúng?', options: ['We went home last night.', 'We went home in last night.', 'We went home on last night.'], answer: 'We went home last night.' },
];
