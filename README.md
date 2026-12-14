# Dhruv Enterprises website
1. `npm install`
2. Copy `.env.example` to `.env` and fill it in (also set ADMIN_USER, ADMIN_PASS, JWT_SECRET, ADMIN_EMAIL, WHATSAPP_NUMBER).
3. `npm start` then open http://localhost:3000 (admin: /admin.html).
First run seeds 6 demo products. Uploads go to your GitHub repo (token needs "contents: write").

## Deploy on Vercel
- Push the whole folder (including `api/` and `vercel.json`) to GitHub and import it in Vercel. Framework preset: Other.
- Add every variable from `.env` under Settings > Environment Variables, then redeploy.
- Vercel limits request bodies to about 4.5 MB, so keep image and PDF uploads under that.
