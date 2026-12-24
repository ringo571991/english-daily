// Grammar bank lesson: prepositions of place and movement. Same format as be-and-ing-lesson.js.
export const PLACE_LESSON = [
  {
    title: 'in, on, under',
    say: ['Con mèo ở đâu? Ba từ bé gặp nhiều nhất:'],
    table: [
      ['**Trong**', 'in', 'The cat is **in** the box.'],
      ['**Trên**, chạm vào', 'on', 'The cat is **on** the box.'],
      ['**Dưới gầm**', 'under', 'The cat is **under** the table.'],
    ],
    note: 'Tiếng Việt nói “tranh **trên** tường”. Tiếng Anh cũng vậy: a picture **on** the wall, vì tranh chạm vào tường.',
    check: { ask: 'The milk is ___ the glass.', options: ['in', 'on', 'under'], answer: 'in' },
  },
  {
    title: 'above và below',
    say: ['Ở **cao hơn** hoặc **thấp hơn** mà **không chạm** vào nhau:'],
    table: [
      ['**Phía trên**, không chạm', 'above', 'The fan is **above** the bed.'],
      ['**Phía dưới**, không chạm', 'below', 'The bed is **below** the fan.'],
    ],
    note: 'Cái cốc **on** the table: chạm vào bàn. Cái đèn **above** the table: treo bên trên.',
    check: { ask: 'The clouds are ___ the mountain. They aren’t on it.', options: ['above', 'below', 'under'], answer: 'above' },
  },
  {
    title: 'Trước, sau, bên cạnh',
    say: ['Đứng ở chỗ nào so với ngôi nhà?'],
    table: [
      ['**Đằng trước**', 'in front of', 'The car is **in front of** the house.'],
      ['**Đằng sau**', 'behind', 'The garden is **behind** the house.'],
      ['**Bên cạnh**', 'next to', 'The shop is **next to** the house.'],
      ['**Ở giữa** hai thứ', 'between', 'The house is **between** two trees.'],
      ['**Đối diện**', 'opposite', 'The park is **opposite** the house.'],
    ],
    check: { ask: 'A – B – C: B is ___ A and C.', options: ['between', 'behind', 'opposite'], answer: 'between' },
  },
  {
    title: 'Đang di chuyển',
    say: ['Đi từ chỗ này sang chỗ khác thì dùng những từ này:'],
    table: [
      ['**Vào trong**', 'into', 'The dog ran **into** the house.'],
      ['**Ra khỏi**', 'out of', 'The dog ran **out of** the house.'],
      ['**Lên** · **xuống**', 'up · down', 'We walked **up** the hill and **down** the hill.'],
      ['**Vòng quanh**', 'around', 'They ran **around** the park.'],
    ],
    check: { ask: 'The frog jumped ___ the water. Now it’s swimming!', options: ['into', 'out of', 'under'], answer: 'into' },
  },
  {
    title: 'Coi chừng! at, in',
    say: ['Những cụm này bé học thuộc:'],
    exceptions: [
      ['ở nhà, ở trường', '**at** home, **at** school', 'at chỉ một địa điểm'],
      ['ở điểm dừng xe buýt', '**at** the bus stop', 'at chỉ một điểm đứng'],
      ['ở thành phố, đất nước', '**in** London, **in** Vietnam', 'nơi rộng thì dùng in'],
      ['chim ở trên cây', '**in** the tree', 'chim đậu giữa cành lá nên dùng in. Quả mọc trên cây thì dùng on: apples **on** the tree'],
    ],
    check: { ask: 'I’m waiting ___ the bus stop.', options: ['at', 'into', 'up'], answer: 'at' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Tưởng tượng một cái hộp:'],
    table: [
      ['Trong · trên · dưới', 'in · on · under', 'It’s **in** the box, **on** the box, **under** the box.'],
      ['Trước · sau · cạnh', 'in front of · behind · next to', 'It’s **behind** the box.'],
      ['Di chuyển', 'into · out of', 'It jumped **into** the box.'],
    ],
  },
];

export const PLACE_GAME = [
  { ask: 'There’s a picture ___ the wall.', options: ['on', 'into', 'under'], answer: 'on' },
  { ask: 'The shoes are ___ the bed, on the floor.', options: ['under', 'above', 'into'], answer: 'under' },
  { ask: 'I sit ___ my friend. I’m on her right.', options: ['next to', 'above', 'into'], answer: 'next to' },
  { ask: 'I can’t see the TV! You’re standing ___ it.', options: ['in front of', 'behind', 'below'], answer: 'in front of' },
  { ask: 'The bird flew ___ the cage. It’s free!', options: ['out of', 'into', 'behind'], answer: 'out of' },
  { ask: 'Mum isn’t at work. She’s ___ home.', options: ['at', 'on', 'into'], answer: 'at' },
];
