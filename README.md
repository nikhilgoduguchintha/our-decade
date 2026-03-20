# A Decade of Us 🌸

A private memory website — you add all the photos/videos and deploy it. She just visits the link and sees everything beautifully.

---

## How to Add Your Memories

### Step 1 — Add your photos and videos
Copy all your photos/videos into the `/public/memories/` folder.

```
public/
  memories/
    photo1.jpg
    photo2.jpg
    video1.mp4
    ...
```

### Step 2 — Edit the memories data file
Open `src/data/memories.js` and add an entry for each file:

```js
{
  id: 1,                          // unique number
  file: '/memories/photo1.jpg',   // must match filename in /public/memories/
  type: 'image',                  // 'image' or 'video'
  caption: 'The day it all began.',
  date: 'Summer 2015',
  emotion: 'love',                // love | laughter | sad | surprise | adventure | milestone
  note: 'I still remember every detail of that afternoon.',
},
```

### Step 3 — Run locally to preview
```bash
npm install
npm run dev
```

---

## Deploy to Vercel (Recommended — free)

1. Push this project to a GitHub repo (keep it **private**)
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel auto-detects Vite — just click Deploy
4. Share the URL with her 💌

## Deploy to GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

Add to `vite.config.js`:
```js
base: '/your-repo-name/',
```

Then run:
```bash
npm run deploy
```

---

## Emotions Legend
| Emotion | Color | Use for |
|---|---|---|
| `love` | 🩷 Rose | Tender, romantic moments |
| `laughter` | 🥂 Gold | Funny, joyful moments |
| `sad` | 💙 Blue | Bittersweet, hard moments |
| `surprise` | 💜 Lavender | Unexpected moments |
| `adventure` | 💚 Green | Travel, outdoors, exploring |
| `milestone` | 🫶 Olive | Big life moments |
