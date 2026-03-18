# Growth Orbit Web — React

## Setup & Run

```bash
cd growth-orbit-web
npm install
npm start
```

Opens at http://localhost:3000

## Build for production

```bash
npm run build
```

Output goes to `build/` folder. Deploy that folder to any static host (Netlify, Vercel, GitHub Pages).

## Deploy to Netlify (free)
1. Run `npm run build`
2. Go to https://netlify.com → drag & drop the `build/` folder
3. Done — live URL in seconds!

## Notes
- API key and playlist ID are in `src/config.js`
- Today's videos = videos whose `publishedAt` date matches today
- Hover the orbit ring to reveal today's video nodes
- Click any node to open the video on YouTube
- Click the center score ring to expand/collapse all videos
