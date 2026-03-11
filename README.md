<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run this app locally

This contains everything you need to run your app locally.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Configure env vars in `.env.local` (see `.env.example`).
3. In Supabase SQL Editor, run:
   `supabase/app_schema.sql`
4. Start both the API server and frontend together:
   `npm run dev`

If you want to run them separately instead:
- API only: `npm run dev:api`
- Frontend only: `npm run dev:web`
