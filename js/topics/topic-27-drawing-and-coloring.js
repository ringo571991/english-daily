// Topic 27 · Drawing and Coloring (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 27,
  title: 'Drawing and Coloring',
  icon: '🖍️',
  sticker: '🎨',
  words: [
    { emoji: '✏️', text: 'pencil' },
    { emoji: '🖍️', text: 'crayons' },
    { emoji: '🖊️', text: 'felt-tip pens' },
    { emoji: '🎨', text: 'paint' },
    { emoji: '🖌️', text: 'paintbrush' },
    { emoji: '📄', text: 'paper' },
    { emoji: '✂️', text: 'scissors' },
    { emoji: '🧴', text: 'glue' },
    { emoji: '🌈', text: 'colors' },
    { emoji: '🖼️', text: 'picture' },
  ],
  sentences: [
    {
      before: 'I like drawing', after: '.',
      options: [{ emoji: '🐱', text: 'animals' }, { emoji: '🌸', text: 'flowers' }, { emoji: '🏠', text: 'houses' }, { emoji: '👸', text: 'princesses' }, { emoji: '🚗', text: 'cars' }],
    },
    {
      before: 'I draw with', after: '.',
      options: [{ emoji: '✏️', text: 'a pencil' }, { emoji: '🖍️', text: 'crayons' }, { emoji: '🖊️', text: 'felt-tip pens' }, { emoji: '🖌️', text: 'a paintbrush' }],
    },
    {
      before: 'In my picture, there is', after: '.',
      options: [{ emoji: '🌳', text: 'a big tree' }, { emoji: '☀️', text: 'a yellow sun' }, { emoji: '🏠', text: 'a small house' }, { emoji: '🐶', text: 'a brown dog' }],
    },
    {
      before: 'I color the sky', after: '.',
      options: [{ emoji: '🔵', text: 'blue' }, { emoji: '🟠', text: 'orange' }, { emoji: '🟣', text: 'purple' }],
    },
    {
      before: 'I give my picture to', after: '.',
      options: [{ emoji: '👩', text: 'my mom' }, { emoji: '👵', text: 'my grandma' }, { emoji: '👩‍🏫', text: 'my teacher' }, { emoji: '👧', text: 'my little sister' }],
    },
  ],
  questions: [
    { ask: 'What do you like drawing?', answer: 'I like drawing …' },
    { ask: 'What do you draw with?', answer: 'I draw with …' },
    { ask: "What's in your picture?", answer: 'In my picture, there is … and there are …' },
    { ask: 'What color is the sun in your picture?', answer: "It's …" },
    { ask: 'Where do you draw?', answer: 'I draw at my desk. / I draw in Art class.' },
    { ask: 'Who do you give your pictures to?', answer: 'I give my pictures to …' },
  ],
  orders: [
    {
      title: 'How I draw a picture',
      steps: [
        { emoji: '📄', text: 'Get some paper and a pencil' },
        { emoji: '🤔', text: 'Think about what to draw' },
        { emoji: '✏️', text: 'Draw the picture with my pencil' },
        { emoji: '🧽', text: 'Rub out the mistakes' },
        { emoji: '🖍️', text: 'Take out my crayons' },
        { emoji: '🌈', text: 'Color the picture' },
        { emoji: '✍️', text: 'Write my name on it' },
        { emoji: '🧹', text: 'Put away my crayons' },
        { emoji: '🖼️', text: 'Show my picture to Mom' },
      ],
    },
  ],
  myTurn: [
    'I like drawing ___.',
    'First, I draw with a ___.',
    'Then, I color it with ___.',
    'In my picture, there is ___ and ___.',
    'The ___ is ___ (color).',
    'Finally, I write my name and give my picture to ___.',
  ],
  tips: {
    look: '"felt-tip pens" là bút dạ (bút lông màu). "colour" là cách viết Anh-Anh của "color".',
    sentence: '"there is" đi với một vật, "there are" đi với nhiều vật: "there are two trees".',
    ask: 'Cầm một bức tranh bé vẽ thật rồi hỏi "What\'s in your picture?". Bé sẽ kể rất chi tiết.',
    play: 'Lần tới bé vẽ, đề nghị bé kể từng bước bằng tiếng Anh trong lúc vẽ.',
    myTurn: 'Để bé nói về một bức tranh thật của bé, càng nhiều chi tiết (màu, vị trí, số lượng) càng tốt.',
  },
};
