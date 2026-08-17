# Winest deployment guide

This app needs a split deployment:

- Frontend: static site on Netlify
- Backend/API: Node app on Render or Railway
- Shared data: MongoDB Atlas or Supabase/Postgres
- Image uploads: Cloudinary or AWS S3

## 1) Frontend on Netlify

1. Push this folder to GitHub.
2. In Netlify, import the repo.
3. Set the publish directory to `.`
4. Keep the frontend as a static site.
5. If you want SPA-style routing, the project already includes a `netlify.toml` file.

## 2) Backend on Render

1. Create a new Web Service on Render.
2. Connect the same GitHub repo.
3. Use the root folder as the app root.
4. Build command:
   npm install
5. Start command:
   node server.js
6. Add environment variables from `.env.example`.

## 3) Environment variables

Create a `.env` file locally based on `.env.example` and fill in your real values:

- PORT=3000
- CORS_ORIGIN=https://your-netlify-site.netlify.app
- GMAIL_USER=your-email@gmail.com
- GMAIL_APP_PASSWORD=your-gmail-app-password
- PAYSTACK_PUBLIC_KEY=pk_live_...
- PAYSTACK_SECRET_KEY=sk_live_...
- NODE_ENV=production

## 4) Shared database requirement

This app currently stores data in local JSON files and local uploads. That only works on one machine. For real multi-user deployment, replace that with MongoDB or Supabase.

Recommended:

- MongoDB Atlas for products and orders
- Cloudinary for product images

## 5) Paystack setup

- Put your public key in the frontend
- Put your secret key only in the backend
- Add a webhook endpoint in Paystack to your hosted backend

## 6) Important note

Netlify cannot host a persistent backend that handles uploads, shared order storage, and multi-user product management the same way a server host can.

Use:

- Netlify = frontend
- Render/Railway = API + shared logic
- MongoDB/Cloudinary = shared data and media

## 7) Next upgrade path

If you want full multi-user e-commerce, the next major step is to migrate from local JSON storage to a real database and add Paystack webhook verification.
