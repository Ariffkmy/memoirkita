# MemoirKita — Live Wedding Gallery

A live photo wall, guestbook and slideshow for your wedding day. Guests scan a QR at the venue — no app, no login. The couple curates everything from a private dashboard.

## Stack

- **Frontend:** React (Vite)
- **Backend:** Supabase (Auth, Database, Storage)
- **Hosting:** Vercel

## Setup

### 1. Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase-schema.sql` in Supabase SQL Editor
3. Create a storage bucket named `memoir-photos` (Settings → Storage → New Bucket, make it public)
4. Get your project URL and anon key from Settings → API

### 2. Environment

```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_SITE_URL=https://memoirkita.vercel.app
```

### 3. Run locally

```bash
npm install
npm run dev
```

### 4. Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Set environment variables in Vercel dashboard (same as `.env`).

## Usage

1. Go to `/dashboard` → Sign up
2. Create an event (wedding name, couple name, date)
3. Share the QR code or link `/g/{slug}` with guests
4. Guests upload photos + leave messages at the venue
5. View, approve, and manage photos from dashboard

## Routes

| Path | Purpose |
|------|---------|
| `/` | Landing page |
| `/g/:slug` | Public guest gallery |
| `/dashboard` | Couple dashboard (login required) |
| `/login` | Couple login |
