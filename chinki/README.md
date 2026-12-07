# A Little World For You ❤️ (1 Month Celebration)

A luxury, cinematic romantic website celebrating your 1-month milestone, built with React, Vite, Framer Motion, and Lucide icons.

---

## 📁 Project Files Explained (Beginner Guide)

- **`index.html`** — Loads the romantic fonts (`Cormorant Garamond`, `Great Vibes`, `Dancing Script`, `Plus Jakarta Sans`) and mounts the website.
- **`package.json`** — Lists the packages used (`react`, `framer-motion`, `lucide-react`, `vite`) and scripts (`npm run dev`, `npm run build`).
- **`src/config/loveStoryConfig.js`** — ⭐ **Your main personalisation file!** Edit `[HER NAME]`, `[MY NAME]`, your 1-month story milestones, your 2–3 gallery photos, your love letter, 25+ reasons, your special song path, and your secret surprise here.
- **`src/styles/theme.css` & `global.css`** — Blush pink, champagne gold, cream white, soft rose, and deep burgundy theme tokens, glassmorphism styles, and ambient petal/heart animations.
- **`src/utils/ambientMelody.js` & `src/hooks/useRomanticAudio.js`** — Plays **"A Special Song For A Special Lady"** after your girlfriend clicks `"Open Your Surprise ❤️"` (uses a soft built-in romantic melody until you add your own MP3).
- **`src/components/CinematicIntro.jsx`** — Opening curtain screen with glowing heart and `"Open Your Surprise ❤️"` button.
- **`src/components/Navbar.jsx`** — Top glassmorphism bar with section links, petal pause toggle, and song play/pause pill.
- **`src/components/SpecialSongBar.jsx`** — Floating mini music pill (`A Special Song For A Special Lady`) with Play/Pause, Mute, MP3 upload, and Minimize controls.
- **`src/components/HeroSection.jsx`** — Hero banner celebrating 1 month together.
- **`src/components/OurStory.jsx`** — 5-chapter relationship timeline for your first month together.
- **`src/components/OurMemories.jsx`** — Centered 2–3 photo gallery with multi-photo upload, hover effects, romantic captions, and click-to-expand lightbox.
- **`src/components/LoveLetter.jsx`** — Interactive 3D envelope with wax seal that opens to reveal your handwritten-style love letter.
- **`src/components/OpenWhenSection.jsx`** — Interactive `"Open When You Need Me"` keepsake notes that reveal comforting messages when tapped.
- **`src/components/SecretSurprise.jsx`** — Hidden glowing heart that reveals `"There's something I've wanted to tell you..."` and your secret message.
- **`src/components/FinalSection.jsx`** — Final cinematic screen (`"And If I Had To Choose Again, I'd Still Choose You."`).

---

## 💌 How to Personalise Names & Messages

1. Open **`src/config/loveStoryConfig.js`**.
2. Replace `"[HER NAME]"` and `"[MY NAME]"` inside `couple`. Every section updates automatically!
3. Edit `storySection.milestones`, `loveLetter.paragraphs`, `openWhenSection.notes`, and `secretSurprise.revealMessage` in the same file.

---

## 📸 How to Add Your 2–3 Photos

1. Copy your 2–3 favourite photos into **`public/photos/`** (for example `photo-1.jpg`, `photo-2.jpg`, `photo-3.jpg`).
2. Open **`src/config/loveStoryConfig.js`** and update `memoriesSection.photos` with `"/photos/photo-1.jpg"`, `"/photos/photo-2.jpg"`, and `"/photos/photo-3.jpg"` (or keep just 2 entries if you have 2 photos!).
3. You can also test them live anytime using **Upload Pictures** in the *Our Memories* section.

---

## 🎵 How to Add Your Special Song

1. Put your MP3 song inside **`public/audio/special-song.mp3`**.
2. Open **`src/config/loveStoryConfig.js`** and set:
   ```js
   audioSrc: "/audio/special-song.mp3",
   ```
3. You can also test an MP3 in the browser anytime by clicking the **Upload** icon on the floating *A Special Song For A Special Lady* pill in the bottom-right corner.

---

## ▶️ How to Run & Publish Online

1. Run locally: `npm run dev`
2. Build for publishing: `npm run build` (creates the `dist/` folder)
3. Drag and drop `dist/` onto [Netlify Drop](https://app.netlify.com/drop) or deploy to Vercel to get a shareable link.
