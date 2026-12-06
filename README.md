# MOTORA — Developed by Fouad A. Harakeh

A starter website prototype with:
- Plate marketplace search by letter, number/pattern and price.
- A–Z letter filter so the interface does not silently omit possible letter variants. This is NOT a legal claim that every letter is valid for every Lebanese registration category; confirm current official formats before launch.
- Cars and parts categories, and a listing form for plates/cars/parts.
- Supabase email/password accounts.
- Admin-only private plate records protected by database Row Level Security (RLS).
- Responsive layout and initial English/Arabic/French language selector.

## Connect the live database
1. Create a free project at https://supabase.com.
2. In Supabase SQL Editor, run all of `supabase/schema.sql`.
3. In Project Settings → API, copy Project URL and anon/public key.
4. Paste them into `SUPABASE_URL` and `SUPABASE_ANON_KEY` at the top of `public/app.js`.
5. Create your account through the website.
6. In Supabase → Authentication → Users, copy your user UUID.
7. In SQL Editor run: `update public.profiles set role='admin' where id='YOUR-USER-UUID';`
8. Upload the `public` folder to Cloudflare Pages or host it as a static site.

Never use the Supabase service_role key in browser code. Private owner information must never be publicly searchable. Only process personal data with proper legal authority, permission, security and retention controls. Do not add home addresses or family-member details by default.

## Current limitations
This is an initial prototype, not audited or production-ready. Demo plates are sample data. Cars/parts have a listing form and category cards, but dedicated filtered browse pages, image uploads, seller verification, moderation dashboard, terms/privacy policy and payment flows are not yet implemented. The language selector currently translates the navigation labels only; full professional translations are a next development step. Check provider free-tier limits before launch.
