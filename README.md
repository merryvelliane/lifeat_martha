# Website Simulasi KPR Gen Z — Rumah Madyopuro Rp 497 Juta

> *"Teman yang jujur soal uang, bukan sales properti."*

## Stack Terkunci (`v1.0`)
- **Frontend & API:** Next.js (App Router, TypeScript strict) + Tailwind CSS + MDX
- **Database:** Supabase (PostgreSQL Free Tier) dengan pemisahan ketat Zona PII terenkripsi (`leads`, `newsletter_subscribers`, `consent_logs`) vs Zona Riset Anonim (`anonymous_simulations`, tanpa FK) + RLS `DENY ALL`
- **Keamanan:** Enkripsi AES-256-GCM + SHA-256 hash + Cloudflare Turnstile + Rate Limiting + Audit Consent UU PDP
- **Hosting:** Netlify Free Tier (`@netlify/plugin-nextjs`)

## Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka `http://localhost:3000`.
> **Mode Lokal Tanpa Supabase:** Jika `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` belum diisi di `.env.local`, API otomatis berjalan pada mode *local in-memory mock* agar kamu bisa langsung mencoba seluruh alur (Landing -> Wizard 3 Langkah -> Hasil 3 Cabang -> Panel Gap -> Newsletter & Unsubscribe).

## Pengujian & Build
```bash
npm test          # 8 Unit Test QA (rumus KPR, AES-256-GCM, normalisasi WA, wa.me builder)
npm run typecheck # TypeScript strict check
npm run build     # Production build & SSG MDX
```

## Setup Supabase & Deploy ke Netlify
1. Jalankan SQL migration di Supabase SQL Editor: [`supabase/migrations/0001_initial_schema.sql`](./supabase/migrations/0001_initial_schema.sql).
2. Isi variabel environment di Netlify Dashboard sesuai [`.env.example`](./.env.example).
3. Lengkapi placeholder proyek & suku bunga aktual di [`config/kpr-config.json`](./config/kpr-config.json) dan foto galeri di `public/images/madyopuro/`.
4. Push repo ke GitHub dan hubungkan ke Netlify (`netlify.toml` sudah siap pakai).
