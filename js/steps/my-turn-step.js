// Step 5 · My Turn: the child talks about themself for up to 60 seconds using the
// sentence frame. Optionally records the child's voice, saved only on this iPad.
import { h, frameWithBlanks } from '../dom-helpers.js';
import { saveRecording } from '../recording-storage.js';

const SPEAK_SECONDS = 60;
const formatTime = (s) => `0:${String(Math.max(s, 0)).padStart(2, '0')}`.replace('0:60', '1:00');

export function renderMyTurn(container, topic) {
  const canRecord = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  let secondsLeft = SPEAK_SECONDS;
  let interval = null;
  let recorder = null;
  let stream = null;
  let audioUrl = null;
  let session = 0;
  let disposed = false;

  const timerEl = h('div', { class: 'timer' }, formatTime(secondsLeft));
  const recordToggle = h('input', { type: 'checkbox', id: 'record-toggle', checked: canRecord });
  const status = h('p', { class: 'record-status' },
    canRecord ? '' : 'Thiết bị này chưa cho ghi âm. Bé vẫn nói bình thường nhé.');
  const playback = h('div', { class: 'playback' });
  const startBtn = h('button', { class: 'btn btn-good btn-big', onclick: start }, '🎤 Start');
  const stopBtn = h('button', { class: 'btn btn-soft btn-big', onclick: stop, hidden: true }, '⏹ Stop');

  container.replaceChildren(
    h('h2', { class: 'step-heading' }, topic.heading || 'Your turn! Tell me about you.'),
    h('ol', { class: 'frame-list' }, topic.myTurn.map((line) => h('li', {}, frameWithBlanks(line)))),
    h('div', { class: 'button-row' }, timerEl, startBtn, stopBtn),
    canRecord ? h('label', { class: 'record-toggle', for: 'record-toggle' },
      recordToggle, ' Ghi âm giọng bé (chỉ lưu trên iPad này)') : null,
    status,
    playback);

  // Each Start opens a new session; Stop and leaving the page end it. A mic permission
  // prompt that resolves after its session ended must not turn the mic on.
  async function start() {
    const mySession = ++session;
    secondsLeft = SPEAK_SECONDS;
    timerEl.textContent = formatTime(secondsLeft);
    startBtn.hidden = true;
    stopBtn.hidden = false;
    status.textContent = '';
    if (canRecord && recordToggle.checked) await startRecording(mySession);
    if (mySession !== session) return;
    interval = setInterval(() => {
      secondsLeft -= 1;
      timerEl.textContent = formatTime(secondsLeft);
      if (secondsLeft <= 0) stop();
    }, 1000);
  }

  async function startRecording(mySession) {
    try {
      const micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (mySession !== session) {
        micStream.getTracks().forEach((track) => track.stop());
        return;
      }
      stream = micStream;
      const clipChunks = [];
      const clipRecorder = new MediaRecorder(stream);
      clipRecorder.ondataavailable = (event) => { if (event.data.size) clipChunks.push(event.data); };
      clipRecorder.onstop = () => saveClip(clipChunks, clipRecorder.mimeType);
      clipRecorder.start();
      recorder = clipRecorder;
      status.textContent = '🔴 Đang ghi âm…';
    } catch (err) {
      console.warn(err);
      releaseMic();
      status.textContent = 'Chưa được phép dùng micro. Bé vẫn nói bình thường nhé.';
    }
  }

  function releaseMic() {
    stream?.getTracks().forEach((track) => track.stop());
    stream = null;
  }

  function stop() {
    session += 1;
    clearInterval(interval);
    interval = null;
    startBtn.hidden = false;
    stopBtn.hidden = true;
    startBtn.textContent = '🎤 Again';
    if (recorder && recorder.state !== 'inactive') recorder.stop();
    recorder = null;
    releaseMic();
  }

  async function saveClip(chunks, mimeType) {
    if (!chunks.length) return;
    const blob = new Blob(chunks, { type: mimeType || 'audio/mp4' });
    if (disposed) {
      // The page was left mid-recording: keep the clip, skip the UI.
      saveRecording(topic.number, blob).catch((err) => console.warn(err));
      return;
    }
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    audioUrl = URL.createObjectURL(blob);
    playback.replaceChildren(h('audio', { controls: true, src: audioUrl }));
    try {
      await saveRecording(topic.number, blob);
      status.textContent = '✅ Đã lưu. Bố mẹ nghe lại trong Góc bố mẹ.';
    } catch (err) {
      console.warn(err);
      status.textContent = 'Không lưu được bản ghi, nhưng vẫn nghe lại được ngay dưới đây.';
    }
  }

  const cleanup = () => {
    disposed = true;
    stop();
    if (audioUrl) URL.revokeObjectURL(audioUrl);
  };
  cleanup.stop = stop; // ends the recording but keeps the playback on screen
  return cleanup;
}
