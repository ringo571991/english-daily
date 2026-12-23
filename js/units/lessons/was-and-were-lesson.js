// Grammar lesson for Movers unit 12: "be" in the past (was / were), there was / there were, and
// nouns that cannot be counted. Same format as be-and-ing-lesson.js.
export const WAS_AND_WERE_LESSON = [
  {
    title: 'Bây giờ và hôm qua',
    picture: 'cake',
    say: ['Tiếng Việt nói “**hôm qua** có bánh”. Tiếng Anh thì chính từ **is, are** cũng phải đổi khi kể chuyện **đã qua**.'],
    table: [
      ['**Bây giờ**: now', 'is / are', 'The cake **is** on the table now.'],
      ['**Đã qua**: yesterday, last week', 'was / were', 'The cake **was** on the table yesterday.'],
    ],
    note: 'Từ báo chuyện đã qua: **yesterday** (hôm qua), **last** night (tối qua), **last** week (tuần trước), two days **ago** (hai ngày trước).',
    check: { ask: 'It ___ sunny yesterday.', options: ['was', 'is'], answer: 'was' },
  },
  {
    title: 'was hay were?',
    say: ['Nhìn **chủ ngữ**. Hai anh em **am, is** đổi thành **was**. Còn **are** đổi thành **were**.'],
    table: [
      ['I · He · She · It', 'was', 'I **was** at a party.'],
      ['You · We · They', 'were', 'We **were** happy.'],
      ['**Một** người, một vật', 'was', 'Tom **was** at school.'],
      ['**Từ hai** trở lên', 'were', 'Tom and Sam **were** at school.'],
    ],
    note: 'Coi chừng: bây giờ là I **am**, hôm qua là I **was**. Còn **you**: bây giờ là you **are**, hôm qua là you **were**, dù chỉ nói với một người.',
    check: { ask: 'My friends ___ at the park yesterday.', options: ['were', 'was', 'are'], answer: 'were' },
  },
  {
    title: 'Nói “không” và hỏi',
    say: ['Làm giống hệt is và are: thêm **not** để nói không, đưa lên **đầu câu** để hỏi.'],
    table: [
      ['😊 Có', 'was', 'She **was** at home.'],
      ['🙅 Không', 'wasn’t', 'She **wasn’t** at home.'],
      ['🙅 Không', 'weren’t', 'They **weren’t** at home.'],
      ['❓ Hỏi', 'Was…?', '**Was** she at home? Yes, she **was**.'],
    ],
    check: { ask: '___ they happy yesterday? – Yes, they were.', options: ['Were', 'Was', 'Are'], answer: 'Were' },
  },
  {
    title: 'Có một, có nhiều',
    picture: 'balloons',
    say: ['Muốn nói “ở đó **có**…” thì dùng **there**. Lần này nhìn thứ đứng **ngay sau**: một hay nhiều?'],
    table: [
      ['Bây giờ, **một**', 'there is', '**There is** a balloon.'],
      ['Bây giờ, **nhiều**', 'there are', '**There are** three balloons.'],
      ['Hôm qua, **một**', 'there was', '**There was** a balloon.'],
      ['Hôm qua, **nhiều**', 'there were', '**There were** three balloons.'],
    ],
    check: { ask: 'There ___ five presents yesterday.', options: ['were', 'was', 'are'], answer: 'were' },
  },
  {
    title: 'Thứ không đếm được',
    picture: 'bottle',
    say: ['Bé thử đếm nước xem: một nước, hai nước? Không đếm được! Những thứ như vậy gọi là **danh từ không đếm được**.'],
    table: [
      ['Đồ uống', '🥛', 'water, milk, juice, lemonade'],
      ['Đồ ăn', '🍚', 'rice, bread, cheese, pasta'],
      ['Thứ khác', '💰', 'money, homework, music'],
    ],
    note: 'Không đặt **a, an, one, two** ở trước và không thêm **s**. Dùng **some**: some water, some rice.',
    check: { ask: 'Từ nào không đếm được?', options: ['milk', 'egg', 'apple'], answer: 'milk' },
  },
  {
    title: 'Không đếm được thì dùng is, was',
    say: ['Dù nhiều đến mấy, thứ không đếm được vẫn dùng **is** (bây giờ) và **was** (hôm qua), giống như **một** thứ.'],
    pairs: [
      ['❌', 'There were some water.', 'water không đếm được'],
      ['✅', 'There **was** some **water**.', 'đúng rồi!'],
      ['✅', 'There **were** some **apples**.', 'apples đếm được, có nhiều'],
    ],
    note: 'Thấy **some** thì chưa chọn vội. Nhìn từ đứng **sau some**: có đếm được không?',
    check: { ask: 'There ___ some lemonade at the party yesterday.', options: ['was', 'were', 'are'], answer: 'was' },
  },
  {
    title: 'Coi chừng! Dễ chọn nhầm',
    say: ['Những từ này hay làm bé nhầm:'],
    exceptions: [
      ['two bottles of water', 'there **were**', 'nước không đếm được, nhưng **chai** thì đếm được: hai chai'],
      ['bread', 'there **was**', 'tiếng Việt đếm “một cái bánh mì”, tiếng Anh thì **không đếm** bread'],
      ['children', 'there **were**', 'không có s ở cuối nhưng là **nhiều** bạn nhỏ'],
      ['people', 'there **were**', 'không có s ở cuối nhưng là **nhiều** người'],
    ],
    check: { ask: 'There ___ two glasses of milk on the table yesterday.', options: ['were', 'was', 'is'], answer: 'were' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Bé tự hỏi hai câu: **Bây giờ hay đã qua?** Rồi: **Một hay nhiều?**'],
    table: [
      ['**Một**, hoặc không đếm được', 'is → was', 'There **was** a cake. There **was** some juice.'],
      ['**Từ hai** trở lên', 'are → were', 'There **were** ten cups.'],
    ],
    note: 'Riêng **I** đi với **was**, **you** đi với **were**. Các động từ khác như play, go đổi thế nào khi kể chuyện đã qua, bé sẽ học ở bài 15.',
  },
];

export const WAS_AND_WERE_GAME = [
  { ask: 'I ___ at a party yesterday.', options: ['was', 'were', 'am'], answer: 'was' },
  { ask: 'You ___ very funny yesterday!', options: ['were', 'was', 'are'], answer: 'were' },
  { ask: 'The cake ___ very big. We ate it all!', options: ['was', 'were'], answer: 'was', picture: 'cake' },
  { ask: 'There ___ some balloons at the party last week.', options: ['were', 'was', 'are'], answer: 'were', picture: 'balloons' },
  { ask: 'There ___ some water in the bottle yesterday.', options: ['was', 'were', 'are'], answer: 'was', picture: 'bottle' },
  { ask: 'Look! There ___ some presents on the table now.', options: ['are', 'were', 'is'], answer: 'are', picture: 'presents' },
  { ask: 'There ___ a lot of people in the shop yesterday.', options: ['were', 'was', 'is'], answer: 'were', picture: 'supermarket' },
  { ask: 'Sam ___ sad yesterday. He was happy.', options: ['wasn’t', 'weren’t', 'isn’t'], answer: 'wasn’t' },
];
