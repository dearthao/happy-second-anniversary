import { DEFAULT_LETTER, type LetterContent } from '../content/letter';

const LEGACY_SESSION_KEY = 'anniversary_v2_unlocked_letter';
const DEFAULT_DEV_PASSCODE = '2years';
const PBKDF2_ITERATIONS = 250_000;

interface EncryptedEnvelope {
  v: 1;
  salt: string;
  iv: string;
  ct: string;
}

function fromBase64(b64: string): Uint8Array<ArrayBuffer> {
  const binary = atob(b64);
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function decryptLetterPayload(
  encodedPayload: string,
  passcode: string,
): Promise<LetterContent | null> {
  try {
    const parsed = JSON.parse(atob(encodedPayload)) as EncryptedEnvelope;
    if (parsed.v !== 1 || !parsed.salt || !parsed.iv || !parsed.ct) {
      return null;
    }

    const salt = fromBase64(parsed.salt);
    const iv = fromBase64(parsed.iv);
    const ciphertext = fromBase64(parsed.ct);

    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(passcode),
      'PBKDF2',
      false,
      ['deriveKey'],
    );

    const aesKey = await crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt,
        iterations: PBKDF2_ITERATIONS,
        hash: 'SHA-256',
      },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['decrypt'],
    );

    const plainBuffer = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      aesKey,
      ciphertext,
    );

    const decoded = new TextDecoder().decode(plainBuffer);
    const letter = JSON.parse(decoded) as LetterContent;
    if (!letter || !Array.isArray(letter.paragraphs)) {
      return null;
    }
    return letter;
  } catch {
    return null;
  }
}

export async function unlockWithPasscode(rawInput: string): Promise<LetterContent | null> {
  const passcode = rawInput.trim();
  if (!passcode) return null;

  const encryptedPayload = import.meta.env.VITE_ENCRYPTED_LETTER?.trim();
  if (encryptedPayload) {
    return decryptLetterPayload(encryptedPayload, passcode);
  }

  const configuredHash = import.meta.env.VITE_PASSCODE_HASH?.trim().toLowerCase();
  const inputHash = await sha256Hex(passcode);

  if (configuredHash) {
    return inputHash === configuredHash ? DEFAULT_LETTER : null;
  }

  // Local dev fallback when no .env variables are configured yet
  const fallbackHash = await sha256Hex(DEFAULT_DEV_PASSCODE);
  return inputHash === fallbackHash ? DEFAULT_LETTER : null;
}

export function clearLegacySessionUnlock(): void {
  try {
    sessionStorage.removeItem(LEGACY_SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}
