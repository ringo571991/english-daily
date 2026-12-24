// Grammar bank lesson: question words and the order of a question. Same format as be-and-ing-lesson.js.
export const QUESTION_WORDS_LESSON = [
  {
    title: 'Từ để hỏi',
    say: ['Muốn biết điều gì thì chọn từ để hỏi đó, đặt ở **đầu câu**:'],
    table: [
      ['Ai?', 'Who', '**Who** is that? – My aunt.'],
      ['Cái gì?', 'What', '**What** is this? – A kite.'],
      ['Ở đâu?', 'Where', '**Where** is the cat? – Under the bed.'],
      ['Khi nào?', 'When', '**When** is your birthday? – In May.'],
      ['Tại sao?', 'Why', '**Why** are you sad? – Because I lost my bear.'],
      ['Cái nào?', 'Which', '**Which** bag is yours? – The red one.'],
      ['Của ai?', 'Whose', '**Whose** hat is this? – Dad’s.'],
    ],
    check: { ask: '___ is my bag? – It’s on the chair.', options: ['Where', 'When', 'Who'], answer: 'Where' },
  },
  {
    title: 'Hỏi với How',
    say: ['**How** là “thế nào”. Ghép thêm một từ thì thành nhiều câu hỏi khác:'],
    table: [
      ['Thế nào?', 'How', '**How** are you? – Fine, thanks.'],
      ['Mấy tuổi?', 'How old', '**How old** are you? – I’m eight.'],
      ['Bao nhiêu?', 'How many', '**How many** pets have you got? – Two.'],
      ['Bao lâu một lần?', 'How often', '**How often** do you swim? – Every Friday.'],
    ],
    check: { ask: 'How ___ is your brother? – He’s ten.', options: ['old', 'many', 'often'], answer: 'old' },
  },
  {
    title: 'Xếp câu hỏi',
    say: ['Sau từ để hỏi là **do, does** hoặc **did**, rồi đến chủ ngữ, rồi mới đến động từ giữ nguyên.'],
    formula: ['Where', 'do', 'you', 'live?'],
    formulaLabels: ['từ để hỏi', 'do / does / did', 'ai', 'động từ'],
    note: 'Có **am, is, are, was, were, can** hay **have got** thì không cần do: What **are** you doing? Where **can** I sit? What **have** you **got**?',
    check: { ask: 'What ___ she eat for lunch? – She eats rice.', options: ['does', 'do', 'is'], answer: 'does' },
  },
  {
    title: 'Coi chừng! Who không cần does',
    say: ['Khi hỏi **ai làm** việc đó, đặt **Who** ngay trước động từ, động từ thêm **s**:'],
    pairs: [
      ['✅', '**Who feeds** the chickens?', 'hỏi người làm'],
      ['❌', 'Who does feed the chickens?', 'thừa **does**'],
      ['✅', '**What does** she feed?', 'hỏi thứ khác thì vẫn cần does'],
    ],
    check: { ask: 'Who ___ in this house? – Mr Brown.', options: ['lives', 'does live', 'live'], answer: 'lives' },
  },
  {
    title: 'Hai câu hỏi hay gặp',
    say: ['Hai câu này bé học thuộc cả câu:'],
    exceptions: [
      ['What’s … like?', '… **thế nào?**', 'What’s the weather **like**? – It’s sunny. Chữ like ở đây **không** phải là thích.'],
      ['What’s the matter?', '**Bị làm sao thế?**', 'What’s the matter? – I’ve got a cold.'],
    ],
    check: { ask: 'What’s the weather like? – ___', options: ['It’s windy.', 'Yes, I like it.', 'It’s Monday.'], answer: 'It’s windy.' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Từ để hỏi luôn đứng **đầu câu**:'],
    table: [
      ['Ai · Cái gì', 'Who · What', '**Who** is it? **What** is it?'],
      ['Ở đâu · Khi nào', 'Where · When', '**Where** did you go? **When** did you go?'],
      ['Tại sao · Thế nào', 'Why · How', '**Why** did you go? **How** did you go?'],
    ],
  },
];

export const QUESTION_WORDS_GAME = [
  { ask: '___ is your teacher? – Miss Lee.', options: ['Who', 'What', 'Where'], answer: 'Who' },
  { ask: '___ do you get up? – At six o’clock.', options: ['When', 'Where', 'Why'], answer: 'When' },
  { ask: '___ is she crying? – Because she fell.', options: ['Why', 'Who', 'When'], answer: 'Why' },
  { ask: 'How ___ apples are there? – Five.', options: ['many', 'old', 'often'], answer: 'many' },
  { ask: 'Where ___ you go yesterday?', options: ['did', 'do', 'are'], answer: 'did' },
  { ask: 'What’s the matter? – ___', options: ['I’ve got a headache.', 'It’s sunny.', 'I like football.'], answer: 'I’ve got a headache.' },
];
