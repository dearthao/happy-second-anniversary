#!/usr/bin/env node
/**
 * Encrypts your anniversary letter JSON using PBKDF2 + AES-256-GCM (Web Crypto compatible)
 * so the plaintext letter never appears inside the public GitHub Pages JavaScript bundle.
 *
 * Usage:
 *   npm run encrypt-letter
 */
import crypto from 'node:crypto';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import fs from 'node:fs/promises';
import path from 'node:path';

const PBKDF2_ITERATIONS = 250_000;

async function main() {
  const rl = readline.createInterface({ input, output });
  try {
    console.log('\n2nd Anniversary Postcard - Web Crypto Passcode & Encryption Helper\n');
    const passcode = (await rl.question('Enter secret passcode: ')).trim();
    if (!passcode) {
      console.error('Passcode cannot be empty.');
      process.exit(1);
    }

    const mode = (await rl.question('Encrypt a JSON letter file (e) or hash-only mode (h)? [h/e]: ')).trim().toLowerCase();
    const hashHex = crypto.createHash('sha256').update(passcode).digest('hex');

    if (mode !== 'e') {
      console.log('\nAdd this line to your .env file:\n');
      console.log(`VITE_PASSCODE_HASH=${hashHex}\n`);
      return;
    }

    const defaultJsonPath = path.resolve(process.cwd(), 'letter.private.json');
    const fileInput = (await rl.question(`Path to letter JSON [${defaultJsonPath}]: `)).trim();
    const targetPath = fileInput ? path.resolve(process.cwd(), fileInput) : defaultJsonPath;
    const rawJson = await fs.readFile(targetPath, 'utf8');
    const parsed = JSON.parse(rawJson);
    if (!parsed || !Array.isArray(parsed.paragraphs)) {
      throw new Error('JSON must have { title, yearBadge, paragraphs: [...], closing }');
    }

    const salt = crypto.randomBytes(16);
    const iv = crypto.randomBytes(12);
    const key = crypto.pbkdf2Sync(passcode, salt, PBKDF2_ITERATIONS, 32, 'sha256');
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    const encrypted = Buffer.concat([cipher.update(JSON.stringify(parsed), 'utf8'), cipher.final()]);
    const authTag = cipher.getAuthTag();
    const combined = Buffer.concat([encrypted, authTag]);

    const envelope = {
      v: 1,
      salt: salt.toString('base64'),
      iv: iv.toString('base64'),
      ct: combined.toString('base64'),
    };
    const encoded = Buffer.from(JSON.stringify(envelope), 'utf8').toString('base64');

    console.log('\nAdd this line to your .env file (leave letter.private.json out of git):\n');
    console.log(`VITE_ENCRYPTED_LETTER=${encoded}\n`);
  } finally {
    rl.close();
  }
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
