# Maroon Apology Website (React + Vite)

A romantic, maroon-themed interactive apology website with a letter, two videos, and a repeating forgiveness flow until accepted.

## How to Run
1. Extract this zip folder.
2. Open a terminal inside `apology-website`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Where to Put Your Videos
Put your two `.mp4` videos inside the **`public/videos/`** folder with these exact names:
- `public/videos/video1.mp4` — Plays right after clicking **Open Letter**.
- `public/videos/video2.mp4` — Plays right after clicking **Accept the Apology**.

## How the Flow Works
1. **Envelope Screen:** Shows the sealed letter with **Open Letter** and **Not Accept**.
2. **Video 1:** Clicking **Open Letter** plays `video1.mp4`.
3. **Apology Letter:** Once `video1.mp4` finishes, the full apology letter appears with **Accept the Apology** and **Not Accept**.
4. **Video 2:** Clicking **Accept the Apology** plays `video2.mp4`.
5. **Final Message:** Once `video2.mp4` finishes, the final heartfelt message is shown.
6. **Repeat Loop:** Clicking **Not Accept** on either screen repeats the entire process from the beginning with a gentle message until the apology is accepted.
