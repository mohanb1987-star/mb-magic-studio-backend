MB MAGIC STUDIO – Agnes AI Backend Starter

இது Backend starter மட்டும். தற்போதைய GitHub Pages website-க்கு இன்னும் இணைக்கப்படவில்லை.

தேவை: Node.js 20+, Agnes API key, Node.js backend hosting.

உங்கள் கணினியில்:
1. ZIP extract செய்யவும்.
2. `npm install` இயக்கவும்.
3. `.env.example`-ஐ `.env` என்று copy செய்யவும்.
4. `.env`-ல் AGNES_API_KEY இடத்தில் உங்கள் ரகசிய key சேர்க்கவும்.
5. `npm start` இயக்கவும்.
6. http://localhost:3000/api/status திறக்கவும்.

API:
GET /api/status
POST /api/video
JSON: {"prompt":"A cinematic sunrise over a village road","seconds":"5","size":"720P","model":"agnes-video-2.5-flash"}
GET /api/video/VIDEO_ID?model=agnes-video-2.5-flash

முக்கிய பாதுகாப்பு:
- .env கோப்பை GitHub-ல் upload செய்யாதீர்கள்.
- API key-ஐ index.html, browser code அல்லது chat-ல் போடாதீர்கள்.
- Hosting provider-ன் Environment Variables / Secrets பகுதியில் மட்டும் வைக்கவும்.
- Agnes Dashboard-ல் தற்போதைய விலை மற்றும் இலவச quota சரிபார்க்கவும். இலவச சலுகைகள் மாறலாம்.
- இது daily 5-video limit, login, storage அல்லது public-launch security இன்னும் வழங்காது.
