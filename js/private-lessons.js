// Opens the password-locked lessons in private/. The password itself is never stored: only a
// non-extractable key is kept in IndexedDB, so this iPad asks for the password once.
import { deriveKey, unlockJson, fromBase64 } from './vault-crypto.js';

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
  const response = await fetch(`private/${name}.bin`, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`${name} ${response.status}`);
  return unlockJson(session.key, name, new Uint8Array(await response.arrayBuffer()));
}

export async function lockAgain() {
  session = null;
  await keyStore('readwrite', (store) => store.delete(KEY_ID));
}
