// The 5 steps every lesson follows, with the general tip shown to the parent.
// Topic-specific tips live in each topic file under `tips.<key>`.
import { renderLookAndSay } from './look-and-say-step.js';
import { renderMakeASentence } from './make-a-sentence-step.js';
import { renderAskAndAnswer } from './ask-and-answer-step.js';
import { renderPlay } from './play-games-step.js';
import { renderMyTurn } from './my-turn-step.js';

export const LESSON_STEPS = [
  {
    key: 'look', icon: '👀', name: 'Look & Say', render: renderLookAndSay,
    tip: 'Cho bé nhìn tranh và nói từ trước khi lật thẻ. Lật thẻ thì máy đọc từ đó, mặt sau có chữ và phiên âm. Bé nói đúng thì bấm "✓ Đúng rồi". Bé chưa nói được thì đọc mẫu cho bé nhắc lại, rồi bấm "Lần sau" để từ đó quay lại cuối lượt.',
  },
  {
    key: 'sentence', icon: '🧩', name: 'Make a Sentence', render: renderMakeASentence,
    tip: 'Bé nói cả câu, không chỉ một từ. Bấm "⟳ Đổi hình" để thay hình trong ô trống, bé nói lại câu với từ mới. Bé quên từ thì chạm vào ô trống để hiện chữ.',
  },
  {
    key: 'ask', icon: '💬', name: 'Ask & Answer', render: renderAskAndAnswer,
    tip: 'Bố mẹ đọc câu hỏi, bé trả lời bằng câu đầy đủ. Chưa chắc cách đọc thì bấm "🔊 Nghe câu hỏi". Bé bí thì mở "Gợi ý trả lời". Sau vài câu, bấm "Đổi vai" để bé hỏi lại bố mẹ.',
  },
  {
    key: 'play', icon: '🎲', name: 'Play', render: renderPlay,
    tip: 'Chọn một trò. Picture Talk: bé nhìn tranh và chữ bên dưới rồi nói cả câu. Bí thì bấm "💡 Gợi ý đầu câu", vẫn bí thì bấm "👀 Xem cả câu" cho bé đọc theo. Câu mẫu chỉ để tham khảo, bé nói câu khác mà đúng thì vẫn bấm "✓ Bé nói được". Trò xếp thứ tự: nếu bé xếp khác mà vẫn hợp lý (nhà mình làm khác), khen bé rồi giải thích thứ tự trong bài.',
  },
  {
    key: 'myTurn', icon: '🎤', name: 'My Turn', render: renderMyTurn,
    tip: 'Để bé nói liền một mạch, đừng ngắt giữa chừng. Nghe hết rồi mới sửa 1–2 lỗi quan trọng nhất. Khen trước, sửa sau.',
  },
];
