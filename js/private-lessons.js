// Opens the password-locked lessons in private/. The password itself is never stored: only a
// non-extractable key is kept in IndexedDB, so this iPad asks for the password once.
import { deriveKey, unlockBytes, unlockJson, fromBase64 } from './vault-crypto.js';

const VAULT_URL = 'private/vault.json';
const DB_NAME = 'efdl-vault';
const STORE = 'keys';
const KEY_ID = 'family';

let session = null; // { key, salt, index }

async function keyStore(mode, action) {
  const db = await new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = action(tx.objectStore(STORE));
    tx.oncomplete = () => { db.close(); resolve(request.result); };
    tx.onabort = () => { db.close(); reject(tx.error); };
  });
}

async function fetchVault() {
  const response = await fetch(VAULT_URL, { cache: 'no-cache' });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`vault ${response.status}`);
  return response.json();
}

async function openIndex(key, vault) {
  const index = await unlockJson(key, 'index', fromBase64(vault.index));
  session = { key, salt: vault.salt, index };
  return index;
}

// Resolves to { state: 'open', index } · { state: 'locked' } · { state: 'empty' }.
export async function openWithSavedKey() {
  const vault = await fetchVault();
  if (!vault) return { state: 'empty' };
  try {
    const saved = session?.salt === vault.salt ? session : await keyStore('readonly', (store) => store.get(KEY_ID));
    if (saved?.salt === vault.salt) return { state: 'open', index: await openIndex(saved.key, vault) };
  } catch (err) {
    console.warn(err); // unusable saved key: ask for the password again
  }
  return { state: 'locked' };
}

// Resolves to false when the password is wrong. Network problems throw.
export async function openWithPassword(password) {
  const vault = await fetchVault();
  const key = await deriveKey(password, fromBase64(vault.salt), vault.rounds);
  try {
    await openIndex(key, vault);
  } catch (err) {
    return false;
  }
  await keyStore('readwrite', (store) => store.put({ key, salt: vault.salt }, KEY_ID))
    .catch((err) => console.warn('Không nhớ được khoá, lần sau phải nhập lại.', err));
  return true;
}

export async function loadPrivateLesson(name) {
  const response = await fetchPrivateFile(`${name}.bin`, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`${name} ${response.status}`);
  return unlockJson(session.key, name, new Uint8Array(await response.arrayBuffer()));
}

// Heavy files should not have to be uploaded twice, so they also work next to index.html,
// where they land when private/ was not opened on GitHub before uploading.
async function fetchPrivateFile(name, options) {
  const response = await fetch(`private/${name}`, options);
  return response.status === 404 ? fetch(name, options) : response;
}

// The list of a room, or null when that room was never uploaded.
async function loadRoomIndex(name) {
  const response = await fetchPrivateFile(`${name}.bin`, { cache: 'no-cache' });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`${name} ${response.status}`);
  return unlockJson(session.key, name, new Uint8Array(await response.arrayBuffer()));
}

export const loadStoryIndex = () => loadRoomIndex('stories'); // the twelve months of daily stories
export const loadUnitIndex = () => loadRoomIndex('units'); // the 50 Movers units, `name` only on the ready ones
export const loadWordBank = () => loadRoomIndex('words'); // word topics; pictures are in words-<topic>

// A month file is about 18 MB, so only the bytes of this one story are downloaded.
export async function loadStory(month, story) {
  const { offset, length } = story;
  const response = await fetchPrivateFile(`${month.name}.bin`, {
    headers: { Range: `bytes=${offset}-${offset + length - 1}` },
    cache: 'no-store', // Safari can mix up cached pieces of the same file
  });
  if (!response.ok) throw new Error(`${month.name} ${response.status}`);
  let bytes = new Uint8Array(await response.arrayBuffer());
  if (response.status === 200) bytes = bytes.subarray(offset, offset + length); // server sent the whole file
  const plain = await unlockBytes(session.key, `${month.name}/${story.day}`, bytes);

  let position = 0;
  const cut = (size, type) => new Blob([plain.subarray(position, position += size)], { type });
  return { pages: story.pages.map((size) => cut(size, 'image/jpeg')), audio: cut(story.audio, 'audio/mpeg') };
}

// A file that does not open with the right key means the site holds a mix of old and new files.
export function loadErrorText(err) {
  return err?.name === 'OperationError'
    ? 'File trên trang không khớp nhau. Bố mẹ tải lại cả thư mục private lên GitHub nhé.'
    : 'Chưa tải được bài. Kiểm tra mạng rồi thử lại nhé.';
}

export async function lockAgain() {
  session = null;
  await keyStore('readwrite', (store) => store.delete(KEY_ID));
}
