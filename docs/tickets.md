# Implementation Tickets — Website Simulasi KPR Gen Z (Rumah Madyopuro Rp 497 Juta)

> **Status:** `draft` (v1.0) — Menunggu Approval Gate Phase 3
> **Versi CSV Notion-Ready:** [docs/tickets.csv](./tickets.csv)
> **Pemetaan:** Setiap tiket dipetakan 1-to-1 terhadap PRD (`docs/prd.md`), ERD (`diagrams/erd.mmd`), Arsitektur (`diagrams/system-architecture.mmd`), Alur Pengguna (`diagrams/user-flow.mmd`), dan API Sequence (`diagrams/api-sequence-flow.mmd`).

---

## Ringkasan Daftar Tiket (14 Tiket MVP)

| Code | Priority | Epic | Title | Linked Artifacts |
| :--- | :--- | :--- | :--- | :--- |
| **TKT-001** | `P0` | Foundation & Config | Setup Next.js App Router + Tailwind + MDX + Netlify & `kpr-config.json` | `PRD:BAB-5.1` \| `AGENTS:Section-2-3` \| `ARCH:NetlifyCDN-ConfigFile` |
| **TKT-002** | `P0` | Database & Security | Migrasi Skema Supabase PostgreSQL (PII vs Anonim) & RLS `DENY ALL` | `PRD:BAB-4.2` \| `ERD:leads` \| `ERD:newsletter_subscribers` \| `ERD:consent_logs` \| `ERD:anonymous_simulations` |
| **TKT-003** | `P0` | Core KPR Engine | Mesin Perhitungan KPR (Anuitas, DSR, Floating, Status Kerja) & Unit Test QA | `PRD:BAB-3.1.3` \| `PRD:RQ-003` \| `AGENTS:Section-5` |
| **TKT-004** | `P0` | Security & Privacy | Modul Keamanan: AES-256-GCM PII Crypto, SHA-256 Hash, Turnstile & Rate Limiter | `PRD:BAB-4.2` \| `PRD:BAB-7.1` \| `PRD:RQ-007` \| `API:Middleware` |
| **TKT-005** | `P0` | Backend API | API Route `POST /api/simulations` (Zod, Consent UU PDP, Isolasi DB & `wa.me` Builder) | `PRD:BAB-3.1.2-3.1.4` \| `ERD:leads` \| `ERD:consent_logs` \| `ERD:anonymous_simulations` \| `API:POST /api/simulations` |
| **TKT-006** | `P0` | Frontend Core | Landing Page Mobile-First & Pemilihan 3 Persona | `PRD:BAB-3.1.1` \| `PRD:RQ-001` \| `FLOW:Landing-Persona` |
| **TKT-007** | `P0` | Frontend Core | Wizard Simulasi 3 Langkah + Input WA Wajib, Consent UU PDP & Turnstile | `PRD:BAB-3.1.2` \| `PRD:RQ-002` \| `FLOW:Wizard-3-Step` |
| **TKT-008** | `P0` | Result & Conversion | Halaman Hasil Cabang **Layak** (Detail Rumah, Checklist KPR, CTA `wa.me` & Disclaimer) | `PRD:BAB-3.1.4` \| `PRD:RQ-004` \| `FLOW:ResLayak` |
| **TKT-009** | `P0` | Result & Conversion | Halaman Hasil Cabang **Mepet** & Panel "Cara Menutup Gap" Real-Time | `PRD:BAB-3.1.5` \| `PRD:RQ-005` \| `FLOW:ResMepet-GapPanel` |
| **TKT-010** | `P0` | Result & Nurturing | Halaman Hasil Cabang **Belum Layak** (Zero-Promo Rumah, Rencana 3–5 Th & Opt-in Newsletter) | `PRD:BAB-3.1.4` \| `PRD:RQ-006` \| `FLOW:ResBelum` \| `AGENTS:Constraint-2` |
| **TKT-011** | `P0` | Backend API & UU PDP | API Route `POST /api/newsletter` & `GET /api/unsubscribe` (UU PDP) | `PRD:BAB-3.1.7` \| `PRD:RQ-006` \| `ERD:newsletter_subscribers` \| `ERD:consent_logs` \| `API:POST /api/newsletter` |
| **TKT-012** | `P1` | Content & SEO | Halaman Detail Rumah Madyopuro (Galeri CDN, Spesifikasi, FAQ & CTA Survei) | `PRD:BAB-3.1.6` \| `PRD:BAB-5.3` \| `ARCH:NetlifyCDN` |
| **TKT-013** | `P1` | Content & SEO | Hub Edukasi MDX, Halaman FLPP vs Komersial, Tooltip Jargon, Tentang & Privasi | `PRD:BAB-3.1.7-3.1.8` \| `PRD:RQ-008` \| `ARCH:UI_Content` |
| **TKT-014** | `P1` | Analytics & QA | Integrasi 12 Event Analytics Bebas PII, Optimasi 4G (< 3s) & Eksekusi SIT | `PRD:BAB-2.2` \| `PRD:BAB-4.1` \| `PRD:BAB-7.2` \| `TSRD:tsrd-sit.csv` |

---

## Catatan Bi-Directional Living PRD Sync
Jika ada perubahan pada tiket mana pun (misalnya menambah field di `TKT-007` atau mengubah aturan di `TKT-005`), sistem akan menjalankan **Bi-Directional Impact Analysis** untuk menelusuri dampaknya ke `docs/prd.md`, `diagrams/*.mmd`, `AGENTS.md`, dan `docs/tsrd-sit.csv`, lalu menyajikan **Confirmation Diff** sebelum memperbarui dokumen dan menaikkan versi (`v1.0` -> `v1.1`).
