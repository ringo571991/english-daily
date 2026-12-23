// Grammar lesson for Movers unit 4: which subjects take "have got" and which "has got".
// Same format as be-and-ing-lesson.js.
export const HAVE_GOT_LESSON = [
  {
    title: 'Chủ ngữ là gì?',
    picture: 'curlyboy',
    say: ['**Chủ ngữ** là người, con vật hay đồ vật mà câu đang nói tới. Trong những câu này, chủ ngữ đứng ở **đầu câu**.'],
    table: [
      ['Một người', '🧒', '**Tom** has got curly hair.'],
      ['Một con vật', '🐱', '**My cat** has got a long tail.'],
      ['Nhiều người', '👧👦', '**My friends** have got bikes.'],
    ],
    note: 'Muốn chọn đúng **have** hay **has**, bé tìm chủ ngữ trước đã!',
    check: { ask: 'My sister has got long hair. → Chủ ngữ là:', options: ['My sister', 'long hair', 'has got'], answer: 'My sister' },
  },
  {
    title: 'have got hay has got?',
    say: ['Cả hai đều có nghĩa là **có**. Chọn từ nào là do chủ ngữ:'],
    table: [
      ['I · You · We · They', 'have got', 'I **have got** brown eyes.'],
      ['He · She · It', 'has got', 'She **has got** brown eyes.'],
    ],
    note: 'Mẹo: **has** có chữ **s** ở cuối, giống như trong từ he’**s**, she’**s**, it’**s**.',
    check: { ask: 'They ___ got red hair.', options: ['have', 'has'], answer: 'have' },
  },
  {
    title: 'Chủ ngữ là tên người, con vật, đồ vật',
    say: ['Chủ ngữ không phải là he, she, they thì bé **đếm**: một hay nhiều?'],
    table: [
      ['**Một** → như he, she, it', 'has got', 'My dad **has got** a beard.'],
      ['**Một** con vật', 'has got', 'The dog **has got** big ears.'],
      ['**Từ hai** → như they', 'have got', 'My grandparents **have got** white hair.'],
      ['Hai tên nối bằng **and**', 'have got', 'Tom and Lucy **have got** blue eyes.'],
    ],
    check: { ask: 'Ben and Kim ___ got short hair.', options: ['have', 'has'], answer: 'have' },
  },
  {
    title: 'Coi chừng! Dễ chọn nhầm',
    say: ['Những chủ ngữ này hay làm bé nhầm:'],
    exceptions: [
      ['you', 'you **have** got', '**you** luôn đi với **have**, dù chỉ nói với một người'],
      ['my friend and I', 'we **have** got', 'bạn tớ và tớ = **we**, hai người → have'],
      ['the children', 'they **have** got', 'không có s ở cuối nhưng là **nhiều** bạn nhỏ → have'],
      ['Mr Jones', 'he **has** got', 'có s ở cuối nhưng chỉ là **một** người → has'],
    ],
    note: 'Đừng nhìn chữ s ở cuối. Hãy **đếm** xem có mấy người, mấy con vật.',
    check: { ask: 'The children ___ got a kite.', options: ['have', 'has'], answer: 'have' },
  },
  {
    title: 'Nói nhanh, viết gọn',
    say: ['Khi nói chuyện, mọi người thường nói gọn lại:'],
    table: [
      ['I have got', 'I’ve got', '**I’ve got** two eyes.'],
      ['They have got', 'They’ve got', '**They’ve got** a big house.'],
      ['He has got', 'He’s got', '**He’s got** a moustache.'],
    ],
    note: 'Có **got** đi sau thì ’s là **has**: He’s got a hat. Không có got, như trong He’s happy, thì ’s là **is**.',
    check: { ask: 'She’s got glasses. → She ___ got glasses.', options: ['has', 'is', 'have'], answer: 'has' },
  },
  {
    title: 'Nói “không có”',
    picture: 'man',
    say: ['Thêm **not** ngay sau have hoặc has, rồi viết gọn thành **haven’t**, **hasn’t**.'],
    table: [
      ['I · You · We · They', 'haven’t got', 'We **haven’t got** a dog.'],
      ['He · She · It', 'hasn’t got', 'He **hasn’t got** a beard.'],
    ],
    pairs: [
      ['❌', 'He haven’t got a beard.', '**he** đi với **has**'],
      ['✅', 'He **hasn’t** got a beard.', 'đúng rồi!'],
    ],
    check: { ask: 'I ___ got a moustache!', options: ['haven’t', 'hasn’t'], answer: 'haven’t' },
  },
  {
    title: 'Hỏi và trả lời',
    say: ['Muốn hỏi, đưa **have** hoặc **has** lên đầu câu. Trả lời ngắn thì **bỏ got**.'],
    table: [
      ['Hỏi về **bạn**', 'Have you', '**Have** you **got** a bike? Yes, I **have**.'],
      ['Hỏi về **họ**', 'Have they', '**Have** they **got** a car? No, they **haven’t**.'],
      ['Hỏi về **cô ấy**', 'Has she', '**Has** she **got** glasses? Yes, she **has**.'],
    ],
    note: 'Hỏi bằng **Has** thì trả lời bằng **has**. Hỏi “Have **you**…?” thì trả lời “Yes, **I** have.”',
    check: { ask: 'Has he got red hair? – No, he ___.', options: ['hasn’t', 'haven’t', 'isn’t'], answer: 'hasn’t' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Tìm chủ ngữ, đếm một hay nhiều, rồi chọn:'],
    table: [
      ['I · You · We · They · **từ hai** trở lên', 'have got', 'The girls **have got** long hair.'],
      ['He · She · It · **một**', 'has got', 'The girl **has got** long hair.'],
    ],
  },
];

export const HAVE_GOT_GAME = [
  { ask: 'He ___ got glasses.', options: ['has', 'have'], answer: 'has', picture: 'glasses' },
  { ask: 'I ___ got ten fingers.', options: ['have', 'has'], answer: 'have' },
  { ask: 'My uncle ___ got a moustache.', options: ['has', 'have'], answer: 'has', picture: 'man' },
  { ask: 'Anna and Sue ___ got curly hair.', options: ['have', 'has'], answer: 'have' },
  { ask: 'You ___ got a nice smile!', options: ['have', 'has'], answer: 'have' },
  { ask: 'My cat ___ got wings!', options: ['hasn’t', 'haven’t'], answer: 'hasn’t' },
  { ask: '___ your parents got a car?', options: ['Have', 'Has'], answer: 'Have' },
  { ask: 'Have you got a sister? – Yes, I ___.', options: ['have', 'has', 'am'], answer: 'have' },
];
