// Grammar lesson for Movers unit 13: present simple (every day) against present continuous (now).
// Same format as be-and-ing-lesson.js.
export const EVERY_DAY_OR_NOW_LESSON = [
  {
    title: 'Thường làm hay đang làm?',
    picture: 'man',
    say: ['Cùng một việc lau cửa sổ, nhưng tiếng Anh nói **hai cách**:'],
    table: [
      ['**Thường làm**: tuần nào cũng vậy', '🔁', 'He clean**s** the windows every week.'],
      ['**Đang làm**: nhìn thấy ngay lúc này', '👀', 'He **is** clean**ing** a window now.'],
    ],
    note: 'Cách thứ nhất là **hiện tại đơn**. Cách thứ hai là **hiện tại tiếp diễn**.',
    check: { ask: 'Look! Dad ___ the car now.', options: ['is washing', 'washes', 'wash'], answer: 'is washing' },
  },
  {
    title: 'Tìm từ báo hiệu',
    say: ['Trong câu thường có một từ mách cho bé biết nên chọn cách nào:'],
    table: [
      ['every day, every week', '🔁', 'I walk to school **every day**.'],
      ['always, often, sometimes, never', '🔁', 'She **often** sings.'],
      ['on Mondays, on Sundays', '🔁', 'We swim **on Sundays**.'],
      ['now', '👀', 'I am eating **now**.'],
      ['Look! Listen!', '👀', '**Look!** The cat is running!'],
    ],
    check: { ask: 'She ___ to school every day.', options: ['walks', 'is walking', 'walking'], answer: 'walks' },
  },
  {
    title: 'Hai cách viết khác nhau',
    say: ['Hiện tại đơn chỉ có **động từ** (he, she, it thì thêm s). Hiện tại tiếp diễn có **am / is / are + ing**.'],
    table: [
      ['I · You · We · They', '🔁', 'They **play**.'],
      ['He · She · It', '🔁', 'He play**s**.'],
      ['Ai cũng vậy, thêm **to be**', '👀', 'They **are** play**ing**. He **is** play**ing**.'],
    ],
    pairs: [
      ['❌', 'He is plays now.', 'trộn lẫn hai cách'],
      ['❌', 'He playing now.', 'thiếu **is**'],
      ['✅', 'He **is** play**ing** now.', 'đúng rồi!'],
    ],
    check: { ask: 'Listen! The birds ___.', options: ['are singing', 'sings', 'singing'], answer: 'are singing' },
  },
  {
    title: 'Nói “không”',
    picture: 'cat',
    say: ['Mỗi cách có một từ “không” riêng:'],
    table: [
      ['**Không thường** làm', 'doesn’t', 'The cat **doesn’t** sleep in my bed.'],
      ['**Không đang** làm', 'isn’t', 'The cat **isn’t** sleep**ing** now.'],
    ],
    note: 'Mẹo: việc **đang làm** thì dùng **am not, isn’t, aren’t**. Việc **thường làm** thì dùng **don’t, doesn’t**. Còn câu như He **isn’t** happy, không nói tới việc làm nào, thì vẫn dùng **isn’t** như bài 1.',
    check: { ask: 'It ___ sleeping now. It’s running!', options: ['isn’t', 'doesn’t', 'don’t'], answer: 'isn’t' },
  },
  {
    title: 'Hỏi',
    picture: 'going',
    say: ['Hỏi việc thường làm thì mở đầu bằng **Do / Does**. Hỏi việc đang làm thì mở đầu bằng **Am / Is / Are**.'],
    table: [
      ['Thường làm', 'Does', '**Does** she go upstairs every day?'],
      ['Đang làm', 'Is', '**Is** she go**ing** upstairs now?'],
      ['Thường làm gì?', 'What does', 'What **does** she do on Sundays?'],
      ['Đang làm gì?', 'What is', 'What **is** she do**ing** now?'],
    ],
    check: { ask: 'What ___ you doing now?', options: ['are', 'do', 'does'], answer: 'are' },
  },
  {
    title: 'Coi chừng! Không thêm ing',
    say: ['Những từ này nói về điều mình **nghĩ** hay **thích**, không phải việc đang làm. Có **now** cũng **không** thêm ing:'],
    exceptions: [
      ['like', 'I **like** this cake.', 'thích → không nói I am liking'],
      ['want', 'I **want** some water now.', 'muốn → không nói I am wanting'],
      ['know', 'I **know** the answer now.', 'biết → không nói I am knowing'],
    ],
    check: { ask: 'I ___ an ice cream now!', options: ['want', 'am wanting', 'wanting'], answer: 'want' },
  },
  {
    title: 'Hai câu cạnh nhau',
    say: ['Đọc to từng cặp. Bé thấy khác nhau ở đâu?'],
    table: [
      ['Uncle Jim', '🔁', 'He work**s** in a school.'],
      ['Uncle Jim', '👀', 'He **is** hav**ing** lunch now.'],
      ['My friends', '🔁', 'They often **play** football.'],
      ['My friends', '👀', 'Today they **are** play**ing** tennis.'],
    ],
    note: 'Chú Jim **làm việc** ở trường, đó là việc hằng ngày. Còn **bây giờ** chú đang ăn trưa.',
    check: { ask: 'Mum often makes cakes, but now she ___ soup.', options: ['is making', 'makes', 'make'], answer: 'is making' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Tìm từ báo hiệu trước, rồi mới viết động từ:'],
    table: [
      ['every day, often, on Mondays', '🔁', 'She sing**s**. She **doesn’t** sing. **Does** she sing?'],
      ['now, Look! Listen!', '👀', 'She **is** sing**ing**. She **isn’t** sing**ing**. **Is** she sing**ing**?'],
    ],
  },
];

export const EVERY_DAY_OR_NOW_GAME = [
  { ask: 'He ___ the windows every week.', options: ['cleans', 'is cleaning', 'cleaning'], answer: 'cleans', picture: 'man' },
  { ask: 'Look! The cat ___!', options: ['is running', 'runs', 'run'], answer: 'is running', picture: 'cat' },
  { ask: 'She ___ upstairs now.', options: ['is going', 'goes', 'go'], answer: 'is going', picture: 'going' },
  { ask: 'We often ___ to the park.', options: ['go', 'are going', 'going'], answer: 'go' },
  { ask: 'My dad ___ coffee every morning.', options: ['drinks', 'is drinking', 'drink'], answer: 'drinks' },
  { ask: '___ they coming downstairs now?', options: ['Are', 'Do', 'Does'], answer: 'Are', picture: 'school' },
  { ask: 'She ___ like onions.', options: ['doesn’t', 'isn’t', 'aren’t'], answer: 'doesn’t' },
  { ask: 'Be quiet! The baby ___ now.', options: ['is sleeping', 'sleeps', 'sleep'], answer: 'is sleeping' },
];
