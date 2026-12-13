# Happy 2nd Anniversary - Online Postcard

A vertical 2:3 bi-fold online greeting card built with Vite, React, and TypeScript.

## Features

- **Envelope + Passcode Entry:** Warm wax-sealed envelope intro with Web Crypto verification (SHA-256 passcode hash for quick local editing, or PBKDF2 + AES-256-GCM encrypted letter payload for public GitHub Pages deployment).
- **Real-Card 3D Opening Motion:** Hinged along the left spine with a single `preserve-3d` cover leaf (`src/assets/cover.jpg`), natural paper easing, moving cast shadow, and smooth centering into a two-page spread on desktop.
- **Inside-Left Interactive Polaroid Stack:** Tap or use the arrows to cycle through Year 2 memories with captions.
- **Inside-Right Letter (`Shantell Sans`):** Full Vietnamese diacritic support and safe reading clicks so scrolling or tapping the letter never snaps the card shut.
- **Mobile Focus Mode:** On narrow phones (`< 720px`), the card swings open and frames one full-width page at a time with a `Memories | Letter | Close` switcher.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (defaults to `http://localhost:5173/happy-second-anniversary/`).
When `.env` is unset, the default preview passcode is **`2years`**.

## Personalize Your Card

1. **Edit the letter & captions:** Update `src/content/letter.ts`.
2. **Add your Year 2 photos:** Place photos in `src/assets/memories/`, import them in `src/content/letter.ts`, and assign `src` on each entry in `MEMORY_PHOTOS`.
3. **Set your real passcode (or encrypt the letter for public hosting):**
   ```bash
   npm run encrypt-letter
   ```
   Copy the generated `VITE_PASSCODE_HASH` or `VITE_ENCRYPTED_LETTER` into `.env` (see `.env.example`).
4. **Deploy to GitHub Pages:**
   ```bash
   npm run deploy
   ```
