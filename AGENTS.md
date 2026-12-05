# AGENTS.md — Website Simulasi KPR Gen Z (Rumah Madyopuro Rp 497 Juta)

> **Status:** `draft` (v1.0) — Menunggu Approval Gate Phase 2
> **Arsitektur & Prinsip:** Dokumen ini adalah kontrak teknis tunggal (*single source of truth*) bagi AI coding agent dan engineer yang mengimplementasikan proyek ini.

---

## 1. Ringkasan Proyek & Posisi Brand
- **Produk:** Website Simulasi KPR Gen Z untuk Rumah Madyopuro seharga **Rp 497.000.000**.
- **Posisi Brand:** *"Teman yang jujur soal uang, bukan sales properti."*
- **Tone of Voice:** Bahasa Indonesia santai, empatik, jelas, tidak menggurui, memakai kata ganti **"kamu"** (bukan "Anda"). Hindari jargon bank tanpa tooltip penjelasan (`DSR`, `SLIK`, `BPHTB`). Dilarang membuat urgensi palsu (*"sisa 2 unit!"*) atau menjanjikan persetujuan KPR.

---

## 2. Locked Tech Stack (v1.0)
| Layer | Teknologi Terkunci | Catatan Implementasi |
| :--- | :--- | :--- |
| **Frontend** | Next.js (App Router, TypeScript) + Tailwind CSS + MDX | Mobile-first (< 3 detik di 4G). SSG untuk halaman edukasi MDX & detail rumah; Client Component untuk wizard & panel gap real-time. |
| **Backend / API** | Next.js Route Handlers (berjalan sebagai Netlify Functions) | Validasi payload wajib memakai **Zod**. Endpoint utama: `POST /api/simulations`, `POST /api/newsletter`, `GET /api/unsubscribe`. |
| **Database** | Supabase (PostgreSQL Free Tier) | Akses database HANYA melalui server-side API memakai `SUPABASE_SERVICE_ROLE_KEY`. Row Level Security (RLS) diaktifkan di semua tabel (`DENY ALL` untuk `anon` dan `authenticated`). |
| **Static Assets** | Netlify Static CDN (`public/images/`) | Foto galeri rumah Madyopuro disimpan di repo/CDN Netlify agar hemat kuota egress Supabase Free Tier. |
| **Konfigurasi & Konten** | `config/kpr-config.json` + `content/edukasi/*.mdx` | Tidak ada hardcode angka harga rumah, suku bunga, DSR, atau persentase biaya awal di komponen UI maupun API. |
| **Keamanan & Privasi** | Cloudflare Turnstile + Rate Limiting + AES-256-GCM (PII) + SHA-256 Hash | Nomor WhatsApp & nama dienkripsi sebelum disimpan. Wajib checkbox persetujuan komunikasi eksplisit (default `false`) sesuai UU PDP. |
| **Integrasi Eksternal** | Dynamic `wa.me` Pre-filled Redirect + GA4 / Plausible | **TIDAK ADA** auto-send pesan WA dari sistem. User klik tombol `wa.me` dan mengirim secara manual. |
| **Deployment** | Netlify Free Tier (`@netlify/plugin-nextjs`) | Auto-deploy dari GitHub. Environment variables rahasia hanya di Netlify Dashboard (tidak pernah di-prefix `NEXT_PUBLIC_`). |

---

## 3. Struktur Direktori Target
```text
├── config/
│   └── kpr-config.json             # Konstanta KPR (harga, bunga, DSR, biaya awal, tanggal update)
├── content/
│   └── edukasi/                    # Artikel edukasi & FLPP vs Komersial dalam format MDX
│       ├── flpp-vs-komersial.mdx
│       └── ...
├── public/
│   └── images/madyopuro/           # Foto & materi visual Rumah Madyopuro (WebP/AVIF teroptimasi)
├── src/
│   ├── app/
│   │   ├── page.tsx                # Beranda + pemilihan 3 persona
│   │   ├── simulasi/page.tsx       # Wizard 3 langkah + input WA wajib & consent UU PDP
│   │   ├── hasil/page.tsx          # Halaman hasil 3 cabang (Layak / Mepet / Belum Layak)
│   │   ├── rumah-madyopuro/page.tsx# Detail unit, spesifikasi, galeri, FAQ
│   │   ├── edukasi/                # Hub edukasi & halaman artikel dinamis [slug]
│   │   ├── flpp-vs-komersial/page.tsx
│   │   ├── tentang/page.tsx        # Tentang & Disclaimer
│   │   ├── privasi/page.tsx        # Kebijakan Privasi (UU PDP)
│   │   └── api/
│   │       ├── simulations/route.ts
│   │       ├── newsletter/route.ts
│   │       └── unsubscribe/route.ts
│   ├── components/
│   │   ├── wizard/                 # Step 1, Step 2, Step 3, Turnstile, ConsentCheckbox
│   │   ├── result/                 # ResultLayak, ResultMepet, ResultBelumLayak, GapPanel
│   │   └── ui/                     # Tooltip jargon, RupiahInput, DisclaimerBanner
│   └── lib/
│       ├── kpr/
│       │   ├── calculator.ts       # Pure function perhitungan anuitas, DSR, gap, floating
│       │   ├── wa-template.ts      # Generator URL wa.me pre-filled dinamis per cabang
│       │   └── config.ts           # Loader & validator config/kpr-config.json
│       ├── security/
│       │   ├── crypto.ts           # AES-256-GCM encrypt/decrypt + SHA-256 hashing
│       │   ├── turnstile.ts        # Verifikasi token Cloudflare Turnstile
│       │   └── rate-limit.ts       # Pembatasan request per IP/hash
│       ├── supabase/
│       │   └── server.ts           # Supabase admin client (server-only)
│       └── analytics.ts            # Wrapper 12 event funnel (tanpa kirim gaji persis)
└── supabase/
    └── migrations/
        └── 0001_initial_schema.sql # Skema tabel terpisah (PII vs anonymous_simulations) + RLS
```

---

## 4. Hard Constraints (WAJIB DIPATUHI)
1. **Zero Hardcode Parameter KPR:** Harga rumah (`497_000_000`), `BUNGA_DEFAULT`, `BUNGA_FLOATING_ESTIMASI`, `DSR_LAYAK` (`30%`), `DSR_MEPET` (`35%`), rentang biaya awal, dan `TANGGAL_UPDATE_BUNGA` wajib dibaca dari `config/kpr-config.json`.
2. **Halaman `Belum Layak` Bebas Promosi Rumah:** Komponen `ResultBelumLayak` **DILARANG** menampilkan kartu promosi, harga jual, galeri, atau tombol survei Rumah Madyopuro. Fokus penuh pada pesan empatik, rencana 3–5 tahun, edukasi FLPP, dan opt-in newsletter.
3. **Pemisahan Ketat PII vs Riset Anonim:**
   - Tabel `leads`, `newsletter_subscribers`, dan `consent_logs` menyimpan data teridentifikasi (dengan enkripsi kolom WA/nama).
   - Tabel `anonymous_simulations` **TIDAK BOLEH** memiliki foreign key (`lead_id`), nomor WA, nama, atau nilai gaji persis (hanya simpan rentang/bracket gaji dan DSR).
4. **Kepatuhan UU PDP:**
   - Checkbox persetujuan komunikasi WA/newsletter **wajib `false` (tidak dicentang)** secara default.
   - Server API wajib menolak (`400 Bad Request`) jika `consent_given !== true`.
   - Setiap persetujuan dicatat di `consent_logs` lengkap dengan `policy_version` dan timestamp UTC.
   - Sediakan endpoint/halaman berhenti berlangganan (`/api/unsubscribe?token=...`) yang langsung mencabut status aktif.
5. **WhatsApp Pre-filled Manual (Tanpa Auto-Send):** Sistem hanya menghasilkan tautan `https://wa.me/<ADMIN_WA>?text=<encoded_template>` yang dibuka saat user menekan tombol secara sadar. Tidak ada integrasi pengiriman pesan otomatis.
6. **Analytics Bebas PII:** Event `result_shown` hanya boleh mengirim `hasil` (`layak` | `mepet` | `belum_layak`) dan `income_bracket` (mis. `5_7_juta`, `8_12_juta`), **bukan** angka gaji eksak dan **bukan** nomor WA.
7. **Verifikasi Konten Statistik & FLPP:** Setiap angka statistik (BPS, BI, Deloitte, UNFPA) dan informasi FLPP (Kementerian PKP / BP Tapera) di MDX wajib memiliki tautan sumber primer dan tanggal pengecekan.

---

## 5. Spesifikasi Rumus KPR & Acuan Unit Test QA
Implementasi di `src/lib/kpr/calculator.ts` harus *pure function* dan dapat dipakai bersama di Server (source of truth saat submit) dan Client (Panel Gap real-time):

```ts
plafon = HARGA_RUMAH - dpAmount
i = (annualInterestRatePercent / 100) / 12
n = tenorYears * 12
cicilan = plafon * i / (1 - Math.pow(1 + i, -n))

penghasilanTotal = userSalary + coApplicantSalary
dsr = ((cicilan + existingMonthlyDebt) / penghasilanTotal) * 100

gajiMinimal = cicilan / (DSR_LAYAK / 100)
gapPenghasilan = Math.max(0, gajiMinimal - penghasilanTotal)
```

**Klasifikasi DSR:**
- `dsr <= DSR_LAYAK` (30%) -> `layak`
- `DSR_LAYAK < dsr <= DSR_MEPET` (35%) -> `mepet`
- `dsr > DSR_MEPET` -> `belum_layak`

**Transparansi Tambahan (Keputusan Round 1):**
- Hitung juga `cicilanFloatingEstimasi` memakai `BUNGA_FLOATING_ESTIMASI` (dari config, mis. 11.5%) sebagai informasi sensitivitas setelah masa bunga *fix* berakhir.
- Tampilkan catatan kontekstual berdasarkan `employment_status` (`karyawan_tetap`, `kontrak`, `freelance`, `wirausaha`) tanpa mengubah batas klasifikasi DSR inti.

**Kasus Uji Wajib (Unit Test di `calculator.test.ts`, DP 20% = Rp 99,4 jt, Bunga 9%, Plafon Rp 397,6 jt):**
- Tenor 20 tahun -> cicilan ≈ **Rp 3.577.312** (~Rp 3,58 juta).
- Tenor 25 tahun -> cicilan ≈ **Rp 3.336.647** (~Rp 3,34 juta).
- Gaji Rp 3.000.000, utang 0, tenor 20 th -> `belum_layak`.
- Gaji gabungan Rp 8.000.000, utang 0, tenor 20 th -> DSR ≈ 44,72% -> `belum_layak`.
- Gaji Rp 12.000.000, utang 0, tenor 20 th -> DSR ≈ 29,81% -> `layak`.

---

## 6. Standar Kualitas Kode & Pengujian
- **TypeScript Strict Mode:** `"strict": true`, larang penggunaan `any` tanpa alasan terdokumentasi.
- **Validasi Input:** Rentang gaji Rp 1.000.000 – Rp 200.000.000, format nomor WA Indonesia (`08...` / `628...`), DP 0%–80%, tenor `10 | 15 | 20 | 25`.
- **Testing:** Wajib lulus unit test `calculator.test.ts` & `wa-template.test.ts`, serta skenario SIT pada `docs/tsrd-sit.csv`.
