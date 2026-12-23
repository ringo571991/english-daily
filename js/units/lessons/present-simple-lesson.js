// Grammar lesson for Movers unit 11: which subjects add -s to the verb, and don't / doesn't.
// Same format as be-and-ing-lesson.js.
export const PRESENT_SIMPLE_LESSON = [
  {
    title: 'Ai cần thêm s?',
    picture: 'milkshake',
    say: ['Kể việc **thường làm** thì bé nhìn **chủ ngữ** (người hay vật mà câu đang nói tới) để biết có thêm **s** vào động từ không.'],
    table: [
      ['I · You · We · They', 'không s', 'I **drink** milk.'],
      ['He · She · It', 'thêm s', 'She drink**s** milk.'],
    ],
    note: 'Động từ là từ chỉ việc làm: eat, drink, play… Những từ như like (thích), have (có) cũng là động từ. Mẹo: chỉ có **ba bạn** he, she, it là thích đeo chữ **s**.',
    check: { ask: 'He ___ rice every day.', options: ['eats', 'eat'], answer: 'eats' },
  },
  {
    title: 'Chủ ngữ là tên người, con vật',
    say: ['Bé **đếm** xem chủ ngữ là một hay nhiều:'],
    table: [
      ['**Một** → như he, she, it', 'thêm s', 'My brother like**s** pancakes.'],
      ['**Một** con vật', 'thêm s', 'My cat like**s** fish.'],
      ['**Từ hai** → như they', 'không s', 'My cats **like** fish.'],
      ['Hai tên nối bằng **and**', 'không s', 'Sally and Paul **like** soup.'],
    ],
    note: 'Để ý nhé: “My cat like**s**” có s ở **like**, còn “My cat**s** like” có s ở **cat**. Thường chỉ một bên có s!',
    check: { ask: 'My friends ___ sweets.', options: ['like', 'likes'], answer: 'like' },
  },
  {
    title: 'Khi nào thêm es?',
    say: ['Phần lớn chỉ thêm **s**. Từ kết thúc bằng **ch, sh, s, x, o** thì thêm **es**.'],
    spelling: [['eat', 'eat', 's'], ['drink', 'drink', 's'], ['watch', 'watch', 'es'], ['wash', 'wash', 'es'], ['go', 'go', 'es'], ['do', 'do', 'es']],
    check: { ask: 'watch → ___', options: ['watches', 'watchs', 'watchies'], answer: 'watches' },
  },
  {
    title: 'Từ kết thúc bằng y',
    say: ['Cuối từ là **phụ âm + y**: đổi **y** thành **i**, rồi thêm **es**.'],
    spelling: [['fly', 'fl', 'i', 'es'], ['cry', 'cr', 'i', 'es'], ['carry', 'carr', 'i', 'es'], ['study', 'stud', 'i', 'es']],
    check: { ask: 'fly → ___', options: ['flies', 'flys', 'flyes'], answer: 'flies' },
  },
  {
    title: 'Coi chừng! Dễ viết nhầm',
    say: ['Những từ này không giống các từ ở trên:'],
    exceptions: [
      ['play', 'play**s**', 'trước y là **a**, một nguyên âm → chỉ thêm s'],
      ['buy', 'buy**s**', 'trước y là **u**, một nguyên âm → chỉ thêm s'],
      ['dance', 'dance**s**', 'đã có sẵn **e** ở cuối → chỉ thêm s'],
      ['have', '**has**', 'đặc biệt, không phải haves → bé học thuộc'],
    ],
    check: { ask: 'She ___ pancakes for breakfast.', options: ['has', 'have', 'haves'], answer: 'has', picture: 'pancakes' },
  },
  {
    title: 'Nói “không”: don’t hay doesn’t?',
    picture: 'coffee',
    say: ['Đặt **don’t** hoặc **doesn’t** trước động từ. Chọn từ nào cũng là do chủ ngữ:'],
    table: [
      ['I · You · We · They · **từ hai** trở lên', 'don’t', 'We **don’t** like onions.'],
      ['He · She · It · **một**', 'doesn’t', 'Grandma **doesn’t** drink coffee.'],
    ],
    note: 'don’t = do not, does**n’t** = do**es** not. Bạn he, she, it vẫn cần có **s**, nằm trong chữ do**es**.',
    check: { ask: 'My brother ___ eat meat.', options: ['doesn’t', 'don’t'], answer: 'doesn’t' },
  },
  {
    title: 'Coi chừng! Chỉ một chữ s thôi',
    say: ['Chữ **s** đã chạy sang do**es**n’t rồi, nên động từ **trở về như cũ**.'],
    pairs: [
      ['❌', 'She doesn’t likes tea.', 'thừa **s** ở like'],
      ['❌', 'She don’t like tea.', '**she** đi với **doesn’t**'],
      ['✅', 'She **doesn’t like** tea.', 'đúng rồi!'],
      ['❌', 'He doesn’t has a dog.', '**has** phải trở về **have**'],
      ['✅', 'He **doesn’t have** a dog.', 'đúng rồi!'],
    ],
    check: { ask: 'She doesn’t ___ milk.', options: ['drink', 'drinks', 'drinking'], answer: 'drink' },
  },
  {
    title: 'Hỏi: Do hay Does?',
    picture: 'onions',
    say: ['Đưa **Do** hoặc **Does** lên đầu câu. Động từ cũng **không thêm s**.'],
    table: [
      ['I · you · we · they', 'Do', '**Do** you like onions? Yes, I **do**.'],
      ['he · she · it', 'Does', '**Does** she like onions? No, she **doesn’t**.'],
    ],
    check: { ask: '___ your dad like coffee?', options: ['Does', 'Do', 'Is'], answer: 'Does' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Tìm chủ ngữ trước, rồi mới viết động từ:'],
    table: [
      ['I · You · We · They', 'eat', 'I eat. I **don’t** eat. **Do** you eat?'],
      ['He · She · It', 'eats', 'He eat**s**. He **doesn’t** eat. **Does** he eat?'],
    ],
    note: 'Một câu chỉ cần một chữ **s** của he, she, it: hoặc ở động từ (eat**s**), hoặc ở do**es**.',
  },
];

export const PRESENT_SIMPLE_GAME = [
  { ask: 'My mum ___ tea every morning.', options: ['drinks', 'drink', 'drinkes'], answer: 'drinks', picture: 'tea' },
  { ask: 'We ___ soup on Sundays.', options: ['eat', 'eats'], answer: 'eat', picture: 'soup' },
  { ask: 'Tom and Ben ___ football.', options: ['play', 'plays'], answer: 'play' },
  { ask: 'My sister ___ TV after dinner.', options: ['watches', 'watchs', 'watch'], answer: 'watches' },
  { ask: 'They ___ like cheese.', options: ['don’t', 'doesn’t'], answer: 'don’t', picture: 'cheese' },
  { ask: 'The dog ___ eat sweets.', options: ['doesn’t', 'don’t'], answer: 'doesn’t', picture: 'sweets' },
  { ask: '___ you like watermelon?', options: ['Do', 'Does', 'Are'], answer: 'Do', picture: 'watermelon' },
  { ask: 'Does he ___ pasta?', options: ['like', 'likes', 'liking'], answer: 'like', picture: 'pasta' },
];
