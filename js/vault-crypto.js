// Encryption shared by the website and tools/encrypt-private-lessons.mjs, so the two can
// never disagree. PBKDF2 turns the family password into a key; AES-GCM locks each file and
// detects a wrong password or a damaged file. Layout of locked bytes: 12-byte IV + ciphertext.

export const KEY_ROUNDS = 600000;
export const MIN_PASSWORD_LENGTH = 14;
const IV_BYTES = 12;
const encoder = new TextEncoder();

export async function deriveKey(password, salt, rounds) {
  const material = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: rounds },
    material,
    { name: 'AES-GCM', length: 256 },
    false, // the key can be used but never read back out
    ['encrypt', 'decrypt'],
  );
}

// `label` ties the bytes to one file name, so locked files cannot be swapped around.
export async function lockJson(key, label, value) {
  const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
  const params = { name: 'AES-GCM', iv, additionalData: encoder.encode(label) };
  const sealed = new Uint8Array(await crypto.subtle.encrypt(params, key, encoder.encode(JSON.stringify(value))));
  const out = new Uint8Array(IV_BYTES + sealed.length);
  out.set(iv);
  out.set(sealed, IV_BYTES);
  return out;
}

export async function unlockJson(key, label, bytes) {
  const params = { name: 'AES-GCM', iv: bytes.subarray(0, IV_BYTES), additionalData: encoder.encode(label) };
  const plain = await crypto.subtle.decrypt(params, key, bytes.subarray(IV_BYTES));
  return JSON.parse(new TextDecoder().decode(plain));
}

export function toBase64(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export function fromBase64(text) {
  return Uint8Array.from(atob(text), (char) => char.charCodeAt(0));
}
