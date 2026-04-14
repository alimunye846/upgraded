# yourchannel full platform

An upgraded Next.js + Supabase multi-format creator platform starter.

## Included sections
- Home
- Explore
- Shorts
- Live
- Subscriptions
- Library
- Inbox
- Watch pages
- Channel pages
- Viewer signup
- Creator application with document upload
- Admin approval flow
- Creator studio
- Creator dashboard

## Modes
- **Demo mode**: if Supabase environment variables are missing, the public UI still renders with demo content.
- **Live mode**: once you add Supabase keys and run the SQL, auth, creator onboarding, uploads, admin approval, and creator studio all work.

## Run locally
```bash
npm install
npm run dev
```

## Connect Supabase
1. Copy `.env.example` to `.env.local`
2. Fill in your Supabase keys and site URL
3. In Supabase SQL Editor run:
   - `supabase/schema.sql`
   - `supabase/storage.sql`
4. Create your first admin:
```sql
update public.profiles
set role = 'admin'
where email = 'YOUR_EMAIL_HERE';
```

## Deploy to Vercel
- Framework preset: Next.js
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: leave blank

Add the same environment variables in Vercel and redeploy.
