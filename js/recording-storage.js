// The child's own voice recordings, stored in IndexedDB on this iPad. Nothing is uploaded.
// Audio is stored as an ArrayBuffer (plus its MIME type) because older Safari versions
// could not reliably keep Blob objects in IndexedDB.

const DB_NAME = 'efdl-recordings';
const STORE = 'clips';

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function withStore(mode, action) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = action(tx.objectStore(STORE));
    tx.oncomplete = () => { db.close(); resolve(request?.result); };
    tx.onerror = () => { db.close(); reject(tx.error); };
    tx.onabort = () => { db.close(); reject(tx.error); };
  });
}

export async function saveRecording(topicNumber, blob) {
  const buffer = await blob.arrayBuffer();
  return withStore('readwrite', (store) => store.add({
    topic: topicNumber,
    buffer,
    mime: blob.type || 'audio/mp4',
    createdAt: Date.now(),
  }));
}

export async function listRecordings() {
  const rows = await withStore('readonly', (store) => store.getAll());
  return (rows || []).map((row) => ({
    id: row.id,
    topic: row.topic,
    createdAt: row.createdAt,
    blob: new Blob([row.buffer], { type: row.mime }),
  }));
}

export function deleteRecording(id) {
  return withStore('readwrite', (store) => store.delete(id));
}
