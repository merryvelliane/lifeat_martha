# Product Requirement Document
## **Website Simulasi KPR Gen Z — Rumah Madyopuro Rp 497 Juta**
### Platform Kalkulator Kelayakan KPR Jujur, Edukasi & Lead Generation (MVP)

| | |
| :--- | :--- |
| **Versi** | : 1.0 |
| **Tanggal** | : 3 Desember 2026 |
| **Dibuat** | : Tim Produk & Arsitektur (VibeSpec ProMax) |
| **Jenis** | : Product Requirement Document |
| **Project Director** | : TBD (Diisi Tim Proyek) |
| **Audiens** | : Project Director, Tim Marketing/Konten, Tim Engineering/QA, Tim Legal/Kepatuhan |

---

# **BAB 1 — Pendahuluan**

## 1.1 Latar Belakang
Generasi Z di Indonesia menghadapi kecemasan tinggi terkait kepemilikan rumah pertama karena kesenjangan antara kenaikan harga properti dan pertumbuhan gaji awal, minimnya literasi perhitungan KPR (*Debt Service Ratio*, bunga *fix* vs *floating*, biaya awal di luar DP), serta rasa skeptis terhadap pemasaran properti konvensional yang cenderung *hard-selling*.

Website **Simulasi KPR Gen Z — Rumah Madyopuro Rp 497 Juta** dirancang dengan posisi brand sebagai **"teman yang jujur soal uang, bukan sales properti"**. Melalui simulasi keuangan singkat (< 2 menit di ponsel), pengunjung memperoleh evaluasi jujur (**Layak**, **Mepet**, atau **Belum Layak**) beserta langkah tindak lanjut yang empatik dan konkret: menjadwalkan survei rumah, mengeksplorasi strategi menutup *gap* secara *real-time*, atau mengikuti jalur persiapan jangka panjang (3–5 tahun) dan edukasi alternatif (termasuk perbandingan FLPP vs KPR komersial).

## 1.2 Tujuan Proyek (Project Objectives)
Proyek pengembangan ini bertujuan untuk mencapai sasaran dengan menerapkan prinsip **SMART** (*Specific, Measurable, Achievable, Relevant, Time-bound*):

### 1.2.1 Menjaring Lead Berkualitas untuk Rumah Madyopuro
* **Specific:** Menjaring calon pembeli terverifikasi dari hasil simulasi berstatus **Layak** dan **Mepet** melalui penyimpanan lead terstruktur di database serta redirect ke WhatsApp (`wa.me`) dengan pesan *pre-filled* personal.
* **Measurable:** Mencapai target jumlah lead WhatsApp aktif per bulan sesuai angka target yang ditetapkan tim (*[diisi tim]* lead/bulan) dengan tingkat *completion rate* simulasi terukur (*[diisi tim]*%).
* **Achievable:** Didukung oleh wizard 3 langkah *mobile-first* yang ringan (< 3 detik di jaringan 4G) dan template pesan WhatsApp otomatis tanpa hambatan mengetik manual.
* **Relevant:** Langsung mengonversi segmen *Duo Dual-Income* dan *Dibantu Orang Tua* yang memiliki kesiapan finansial riil untuk rumah seharga Rp 497 juta.
* **Time-bound:** Dievaluasi secara berkala pada 3 bulan pertama pascarilis MVP.

### 1.2.2 Membangun Kepercayaan & Audiens Jangka Panjang (Nurturing)
* **Specific:** Menyediakan jalur persiapan 3–5 tahun, artikel edukasi MDX (termasuk FLPP vs KPR komersial), dan pendaftaran newsletter/pengingat eksplisit bagi pengunjung berstatus **Belum Layak** tanpa menampilkan promosi jualan rumah.
* **Measurable:** Mencapai target jumlah subscriber jalur persiapan dalam 3 bulan pertama (*[diisi tim]* subscriber) serta 0% pelanggaran aturan "tanpa promosi rumah" di halaman Belum Layak.
* **Achievable:** Memanfaatkan konten edukasi statis berbasis MDX yang SEO-friendly dan tone bahasa santai ("kamu").
* **Relevant:** Membangun kredibilitas brand di segmen *Si Single Berjuang* agar kembali ke platform saat kondisi keuangan meningkat.
* **Time-bound:** Berjalan sejak rilis MVP dengan evaluasi pertumbuhan subscriber setiap bulan selama kuartal pertama.

### 1.2.3 Mengumpulkan Data Riset Pasar Kelayakan Secara Anonim
* **Specific:** Merekam distribusi kelayakan KPR, profil persona, dan rentang gaji/DSR pada tabel terisolasi tanpa data pribadi (PII) untuk riset pasar dan pengembangan konten.
* **Measurable:** 100% simulasi valid terekam secara anonim di tabel `anonymous_simulations` tanpa *foreign key* atau identitas pribadi, serta 12 event funnel analytics terkirim akurat.
* **Achievable:** Diimplementasikan pada API `POST /api/simulations` dengan pemisahan skema tabel dan bucketing (rentang gaji & DSR) di sisi server.
* **Relevant:** Memberikan insight berbasis data untuk menyusun konten TikTok/IG dan menilai kesesuaian harga/skema KPR di pasar Madyopuro.
* **Time-bound:** Data riset mulai terkumpul otomatis sejak hari pertama peluncuran MVP.

## 1.3 Pemangku Kepentingan (Stakeholders)
| Pemangku Kepentingan | RACI+ | Tanggung Jawab Terkait |
| :--- | :--- | :--- |
| **Product Owner / Project Director** | Accountable | Menetapkan metrik sukses, menyetujui PRD/perubahan ruang lingkup, melengkapi placeholder brand & legalitas proyek Madyopuro. |
| **Tim Engineering (FE/BE) & QA** | Responsible | Mengimplementasikan Next.js + Netlify + Supabase, akurasi rumus KPR, enkripsi PII, RLS, dan eksekusi TSRD SIT. |
| **Tim Marketing & Konten** | Consulted | Menyusun konten artikel MDX, memverifikasi sumber statistik primer (BPS, BI, BP Tapera), mengelola tindak lanjut chat WhatsApp manual. |
| **Tim Pengembang Properti & Bank Mitra** | Consulted | Menyediakan spesifikasi resmi unit Madyopuro (LT/LB, SHM/HGB), suku bunga aktual, kebijakan DSR, dan rincian biaya awal resmi. |
| **Tim Legal / Kepatuhan Data** | Informed / Consulted | Memastikan naskah Disclaimer, Kebijakan Privasi, dan mekanisme persetujuan eksplisit sesuai **UU Pelindungan Data Pribadi (UU PDP)**. |

## 1.4 Ruang Lingkup Produk (Product Scope)
Ruang lingkup pada proyek ini meliputi:
1. **Landing Page & Pemilihan Persona.** Halaman beranda *mobile-first* dengan headline keresahan Gen Z dan 3 kartu persona (*Si Single Berjuang*, *Duo Dual-Income*, *Dibantu Orang Tua*) yang mengisi *preset* simulasi.
2. **Wizard Simulasi KPR 3 Langkah + Input WhatsApp Wajib & Consent UU PDP.** Form input penghasilan & status kerja (Langkah 1), kewajiban cicilan berjalan (Langkah 2), skema DP/tenor/bunga + nomor WhatsApp wajib + checkbox persetujuan eksplisit (tidak dicentang default) + verifikasi Cloudflare Turnstile (Langkah 3).
   > *Catatan Sinkronisasi Desain:* Berbeda dari draf awal yang meminta WA setelah hasil, keputusan final MVP menetapkan **nomor WhatsApp wajib diisi di form simulasi** agar data lead dan hasil tersimpan konsisten di backend, namun hasil tetap tampil penuh di website dan tombol redirect ke WhatsApp (`wa.me`) bersifat sukarela (dikirim manual oleh pengunjung).
3. **Mesin Perhitungan KPR & Halaman Hasil 3 Cabang.** Kalkulasi anuitas server-side & client-side berbasis file konfigurasi (`config/kpr-config.json`), klasifikasi murni berbasis DSR (`Layak`, `Mepet`, `Belum Layak`), dilengkapi **catatan risiko status pekerjaan** dan **estimasi simulasi bunga floating** sebagai transparansi tambahan, serta tombol `wa.me` *pre-filled* dinamis.
4. **Mode "Strategi Menutup Gap" Real-Time.** Kontrol interaktif pada cabang *Mepet* (tambah DP, perpanjang tenor, gabung penghasilan, lunasi utang) dengan pembaruan hasil instan dan opsi simulasi ulang.
5. **Halaman Detail Rumah Madyopuro & Hub Edukasi MDX.** Halaman spesifikasi/galeri/FAQ unit Madyopuro, artikel edukasi per pillar persona berbasis MDX, halaman perbandingan jujur FLPP vs KPR Komersial, pendaftaran newsletter/pengingat + mekanisme *unsubscribe*, halaman Tentang & Disclaimer, Kebijakan Privasi, dan pelacakan 12 event analytics.
6. **Di Luar Lingkup (Out of Scope — Fase 2).** Chatbot AI tanya-jawab, kalkulator perbandingan sewa vs beli interaktif, akun login user & riwayat simulasi, integrasi CRM otomatis, pengiriman pesan WhatsApp otomatis (WABA), serta simulasi untuk proyek/unit selain Rumah Madyopuro Rp 497 juta.

## 1.5 Definisi Istilah & Referensi (Definitions & References)

### 1.5.1 Definisi Istilah
| Istilah | Definisi Operasional |
| :--- | :--- |
| **DSR (*Debt Service Ratio*)** | Rasio total kewajiban cicilan bulanan (cicilan KPR baru + cicilan berjalan) dibagi total penghasilan bersih bulanan, dinyatakan dalam persen (%). |
| **Plafon KPR** | Nilai pokok pinjaman KPR yang diajukan ke bank (`HARGA_RUMAH - DP`). |
| **Bunga Fix & Floating** | Suku bunga tetap selama periode awal promosi bank (*fix*) dan suku bunga mengambang mengikuti pasar setelah periode *fix* berakhir (*floating*). |
| **FLPP** | Fasilitas Likuiditas Pembiayaan Perumahan — program KPR subsidi pemerintah (di luar kategori Rumah Madyopuro Rp 497 juta yang berstatus KPR komersial). |
| **PII (*Personally Identifiable Information*)** | Data pribadi yang dapat mengidentifikasi individu, khususnya nomor WhatsApp, nama, dan alamat email pada platform ini. |
| **Pre-filled `wa.me`** | Tautan resmi WhatsApp yang membuka aplikasi chat dengan draf teks otomatis; pengiriman tetap memerlukan aksi klik manual dari pengguna. |

### 1.5.2 Referensi
* **Brief Produk Awal:** Dokumen brief *"Website Simulasi KPR Gen Z — Rumah Madyopuro Rp 497 Juta"* (Bagian 1–15).
* **Keputusan Arsitektur:** Hasil *Grill-Me Round 1 & Round 2* (Tech Stack Locked v1.0: Next.js + Netlify + Supabase).
* **Prototipe / Desain UI:** Belum tersedia (akan mengikuti spesifikasi *mobile-first* dan komponen pada PRD ini).

---

# **BAB 2 — Tujuan Produk & Sasaran**

## 2.1 Visi Produk
Menjadi titik awal paling jujur, transparan, dan bebas tekanan bagi Gen Z Indonesia dalam menghitung kesiapan finansial membeli rumah pertama — membantu yang siap melangkah ke survei Rumah Madyopuro, membantu yang *mepet* menemukan strategi menutup *gap*, dan mendampingi yang belum siap dengan peta persiapan realistis.

## 2.2 Metrik Keberhasilan (KPIs)
| Area | Indikator | Target Pengujian / Produksi (3 Bulan Pertama) |
| :--- | :--- | :--- |
| **Pengalaman Pengguna** | Waktu penyelesaian simulasi di perangkat mobile | < 2 menit (100% lulus uji UAT mobile) |
| **Performa Web** | Waktu muat halaman (*Largest Contentful Paint* di 4G) | < 3 detik pada halaman Beranda, Simulasi, dan Edukasi |
| **Akurasi Kalkulasi** | Kesesuaian hasil cicilan & DSR terhadap acuan QA | 100% cocok (toleransi pembulatan ≤ Rp 100) |
| **Funnel & Konversi** | *Completion rate* simulasi (`sim_completed / sim_started`) | Target *[diisi tim]*% |
| **Akuisisi Lead** | Jumlah lead WhatsApp berkualitas (cabang Layak/Mepet) | Target *[diisi tim]* lead/bulan |
| **Nurturing Audiens** | Jumlah subscriber newsletter jalur persiapan (cabang Belum Layak) | Target *[diisi tim]* subscriber |
| **Kepatuhan & Privasi** | Kepatuhan UU PDP & isolasi PII vs Anonim | 0 kebocoran PII di tabel anonim/analytics; 100% consent tercatat |

## 2.3 Target Pengguna & User Persona
| Persona | Ciri Finansial & Demografis | Hasil Simulasi Umum | Peran di Produk & Strategi Konten |
| :--- | :--- | :--- | :--- |
| **Si Single Berjuang** | Usia 22–27 tahun, pekerja lajang, gaji tunggal Rp 5–7 juta/bulan, cemas soal keterjangkauan rumah. | **Belum Layak** | Jangkauan (*reach*), viralitas konten TikTok/IG, dan *nurturing* jangka panjang lewat jalur persiapan & newsletter. |
| **Duo Dual-Income** | Pasangan muda/calon suami-istri, penghasilan gabungan Rp 9–12 juta/bulan ke atas. | **Layak / Mepet** | **Konversi utama** menuju survei Rumah Madyopuro atau konsultasi strategi tutup *gap*. |
| **Dibantu Orang Tua** | Pembeli muda dengan dukungan DP dari orang tua, penjamin, atau skema penggabungan penghasilan keluarga. | **Bervariasi** | Diferensiasi konten dan preset kalkulasi dengan skema DP besar/pendamping. |

---

# **BAB 3 — Kebutuhan Fungsional**

## 3.1 Fitur Utama

### 3.1.1 Landing Page & Pemilihan Persona
**Prioritas:** *Must Have*

| Kondisi Awal | Tindakan | Output |
| :--- | :--- | :--- |
| Pengunjung membuka URL beranda dari TikTok/IG/organik di perangkat mobile atau desktop. | Halaman selesai dimuat dan pengunjung melihat headline keresahan serta 3 kartu persona. | Event `landing_view` terkirim; tampil 3 pilihan persona (*Si Single Berjuang*, *Duo Dual-Income*, *Dibantu Orang Tua*) dan tombol CTA utama **"Cek kemampuanku"**. |
| Pengunjung berada di beranda. | Pengunjung memilih salah satu kartu persona lalu menekan CTA simulasi. | Event `persona_selected` terkirim; pengunjung diarahkan ke `/simulasi?persona=<kode>` dengan *preset* awal sesuai persona (mis. field penghasilan pendamping otomatis terbuka untuk *Duo Dual-Income*). |

### 3.1.2 Wizard Simulasi KPR 3 Langkah + Input WA Wajib & Consent UU PDP
**Prioritas:** *Must Have*

| Kondisi Awal | Tindakan | Output |
| :--- | :--- | :--- |
| Pengunjung masuk ke halaman `/simulasi`. | Sistem menampilkan Langkah 1 (Penghasilan): Gaji bersih bulanan (wajib, format Rupiah otomatis), Penghasilan pasangan/orang tua (opsional), dan Status pekerjaan (`karyawan tetap` / `kontrak` / `freelance` / `wirausaha`). | Event `sim_started` terkirim. Validasi aktif: gaji wajib antara Rp 1.000.000 – Rp 200.000.000. Jika valid dan klik "Lanjut", event `sim_step_completed` (step 1) terkirim dan berpindah ke Langkah 2. |
| Pengunjung berada di Langkah 2 (Kewajiban). | Pengunjung mengisi total cicilan/utang bulanan yang sedang berjalan (opsional, default `0`) lalu klik "Lanjut". | Angka negatif ditolak dengan pesan error ramah. Event `sim_step_completed` (step 2) terkirim dan berpindah ke Langkah 3. |
| Pengunjung berada di Langkah 3 (Skema & Kontak). | Pengunjung mengatur DP (nominal atau persentase via slider, default 20%), Tenor (`10 / 15 / 20 / 25` tahun, default 20), Bunga tahunan (default dari `kpr-config.json`, dapat diubah user), mengisi **Nomor WhatsApp (wajib)**, mencentang **checkbox persetujuan komunikasi UU PDP** (default tidak dicentang), lolos Cloudflare Turnstile, lalu menekan **"Lihat Hasilku"**. | Jika nomor WA tidak valid (bukan format Indonesia `08...`/`628...`) atau checkbox persetujuan belum dicentang, sistem memblokir submit dan menampilkan pesan error ramah tanpa menghapus isian sebelumnya. Jika valid, frontend memanggil `POST /api/simulations`, mengirim event `sim_step_completed` (step 3) & `sim_completed`, lalu menampilkan halaman hasil. |

### 3.1.3 Mesin Perhitungan KPR, Klasifikasi DSR, Catatan Status Kerja & Sensitivitas Floating
**Prioritas:** *Must Have*

| Kondisi Awal | Tindakan | Output |
| :--- | :--- | :--- |
| Payload simulasi valid diterima oleh `POST /api/simulations`. | Server memuat konstanta dari `config/kpr-config.json` (`HARGA_RUMAH = 497_000_000`, `BUNGA_DEFAULT`, `BUNGA_FLOATING_ESTIMASI`, `DSR_LAYAK = 30%`, `DSR_MEPET = 35%`, rentang biaya awal, `TANGGAL_UPDATE_BUNGA`) dan menjalankan rumus anuitas. | Server menghasilkan: `plafon`, `cicilan_bulanan`, `dsr_percent`, klasifikasi (`layak` jika DSR ≤ 30%, `mepet` jika 30% < DSR ≤ 35%, `belum_layak` jika DSR > 35%), `gaji_minimal`, `gap_penghasilan`, rentang estimasi biaya awal di luar DP (BPHTB, notaris, provisi, asuransi), serta **estimasi cicilan bunga floating**. |
| User memilih status pekerjaan `kontrak`, `freelance`, atau `wirausaha`. | Mesin kalkulasi mengevaluasi metadata status kerja. | Klasifikasi DSR inti tetap murni mengikuti ambang DSR, namun hasil melampirkan **catatan kontekstual transparan** (mis. bank umumnya mensyaratkan dokumen penghasilan tambahan/rekening koran 6–12 bulan atau lama kerja/usaha tertentu untuk status non-tetap). |

### 3.1.4 Halaman Hasil 3 Cabang & Redirect `wa.me` Pre-filled
**Prioritas:** *Must Have*

| Kondisi Awal | Tindakan | Output |
| :--- | :--- | :--- |
| Hasil klasifikasi adalah **Layak** (`DSR <= 30%`). | Sistem merender halaman hasil cabang Layak. | Tampil ringkasan cicilan, DSR, rincian DP + rentang biaya awal, simulasi bunga floating, catatan status kerja, kartu Rumah Madyopuro, CTA utama **"Jadwalkan Survei via WhatsApp"** (`wa.me` pre-filled personal), CTA sekunder **"Unduh Checklist Dokumen KPR"**, disclaimer resmi & tanggal update bunga. Event `result_shown` (dengan `hasil: "layak"` dan rentang gaji) terkirim. |
| Hasil klasifikasi adalah **Mepet** (`30% < DSR <= 35%`). | Sistem merender halaman hasil cabang Mepet. | Tampil ringkasan cicilan, DSR, nominal *gap* penghasilan yang harus ditutup, estimasi bunga floating, Panel **"Cara Menutup Gap"** interaktif, CTA **"Konsultasi Strategi via WhatsApp"** (`wa.me` pre-filled), tombol **"Simulasi Ulang"**, serta disclaimer & tanggal update bunga. |
| Hasil klasifikasi adalah **Belum Layak** (`DSR > 35%`). | Sistem merender halaman hasil cabang Belum Layak. | **TIDAK ADA kartu/promosi/harga jual Rumah Madyopuro.** Tampil pesan empatik, target penghasilan/DP/waktu realistis, rencana persiapan 3–5 tahun, tautan edukasi FLPP vs KPR Komersial, form opt-in **Daftar Pengingat/Newsletter** (checkbox default unchecked), tombol opsional `wa.me` khusus tanya jalur persiapan, serta disclaimer & tanggal update bunga. |
| Pengunjung berada di salah satu halaman hasil dan menekan tombol WhatsApp. | Pengunjung mengklik tombol CTA WhatsApp. | Event `cta_survey_click` / `lead_submitted` terkirim; browser membuka `https://wa.me/<ADMIN_WA>?text=<encoded_message>` yang memuat ringkasan hasil & rekomendasi personal. Tidak ada pesan dikirim otomatis sebelum pengunjung menekan tombol Kirim di aplikasi WhatsApp. |

### 3.1.5 Panel "Strategi Menutup Gap" Real-Time & Simulasi Ulang
**Prioritas:** *Must Have*

| Kondisi Awal | Tindakan | Output |
| :--- | :--- | :--- |
| Pengunjung berada di halaman hasil cabang **Mepet**. | Pengunjung menggeser/mengubah kontrol: Tambah DP, Perpanjang Tenor, Gabung Penghasilan, atau Lunasi Utang Berjalan. | Perhitungan dijalankan real-time di sisi klien (memakai fungsi kalkulasi yang sama dengan server). Angka cicilan, DSR, dan status kelayakan berubah seketika; event `gap_control_changed` terkirim. |
| Hasil perubahan di panel mencapai status **Layak** atau pengunjung klik "Simpan/Simulasi Ulang". | Pengunjung menekan tombol konfirmasi simulasi ulang. | Event `resim_completed` terkirim; template pesan `wa.me` diperbarui mengikuti skenario baru dan data anonim tersimpan dengan flag `is_resimulation = true`. |

### 3.1.6 Halaman Detail Rumah Madyopuro & Checklist KPR
**Prioritas:** *Must Have*

| Kondisi Awal | Tindakan | Output |
| :--- | :--- | :--- |
| Pengunjung membuka `/rumah-madyopuro` (dari hasil Layak atau navigasi). | Halaman statis SSG dimuat dari Netlify CDN. | Tampil foto galeri teroptimasi, spesifikasi unit (LT/LB, kamar, legalitas SHM/HGB dari placeholder resmi), lokasi, harga Rp 497 juta, FAQ jujur, tautan kembali ke simulasi, dan tombol `wa.me` survei. |

### 3.1.7 Hub Edukasi MDX, FLPP vs Komersial, Newsletter & Unsubscribe
**Prioritas:** *Must Have*

| Kondisi Awal | Tindakan | Output |
| :--- | :--- | :--- |
| Pengunjung membuka `/edukasi` atau `/flpp-vs-komersial`. | Halaman MDX statis dimuat. | Tampil artikel terstruktur per pillar persona + dasar KPR + perbandingan jujur FLPP vs Komersial dengan komponen `<Tooltip>` jargon bank, tautan sumber primer (BPS/BI/Kementerian PKP/BP Tapera), dan tanggal pengecekan. Event `edu_article_view` terkirim. |
| Pengunjung mengisi form Newsletter/Pengingat dan mencentang opt-in eksplisit. | Pengunjung klik "Daftar Pengingat". | Frontend memanggil `POST /api/newsletter`; data kontak terenkripsi disimpan ke `newsletter_subscribers` + audit log di `consent_logs`; event `newsletter_subscribed` terkirim; sistem menyediakan mekanisme berhenti berlangganan via `GET /api/unsubscribe?token=...`. |

### 3.1.8 Disclaimer, Kebijakan Privasi & Pelacakan Analytics
**Prioritas:** *Must Have*

| Kondisi Awal | Tindakan | Output |
| :--- | :--- | :--- |
| Pengunjung mengakses `/tentang` atau `/privasi`, atau melihat halaman hasil. | Halaman dimuat. | Tampil disclaimer jelas (estimasi bukan persetujuan resmi bank/nasihat keuangan), tanggal pembaruan suku bunga, penjelasan penggunaan data sesuai UU PDP, serta cara mengajukan penghapusan/berhenti berlangganan. |

## 3.2 User Stories / Use Cases
| No. | Role | User Story | Halaman / Menu |
| :--- | :--- | :--- | :--- |
| 1 | Si Single Berjuang | Sebagai pekerja lajang bergaji Rp 6 juta, saya ingin mengetahui secara jujur apakah saya mampu membeli rumah Rp 497 juta dan apa rencana 3–5 tahun yang realistis tanpa dipaksa beli oleh sales. | Beranda, Simulasi, Hasil (Belum Layak) |
| 2 | Duo Dual-Income | Sebagai pasangan dengan gaji gabungan Rp 10–12 juta, saya ingin menyimulasikan gabungan penghasilan, mencoba skenario tambah DP/tenor secara real-time, lalu langsung menjadwalkan survei via WhatsApp jika angkanya cocok. | Beranda, Simulasi, Hasil (Layak/Mepet), Panel Gap |
| 3 | Dibantu Orang Tua | Sebagai Gen Z yang dibantu DP oleh orang tua, saya ingin mengubah persentase DP dan melihat estimasi biaya awal (BPHTB, notaris, provisi) agar tidak kaget saat akad. | Simulasi (Langkah 3), Hasil |
| 4 | Tim Marketing & Produk | Sebagai tim produk, saya ingin melihat distribusi kelayakan KPR secara anonim dan menerima chat WhatsApp pre-filled dari lead berkualitas agar konsultasi lebih cepat dan personal. | Supabase DB, WhatsApp Admin, Analytics Dashboard |
| 5 | Pengunjung Newsletter | Sebagai subscriber jalur persiapan, saya ingin bisa berhenti berlangganan kapan saja lewat satu klik agar privasi saya terjaga sesuai UU PDP. | Unsubscribe (`/api/unsubscribe`), Kebijakan Privasi |

## 3.3 Alur Pengguna (User Flow)
Alur pengguna end-to-end mulai dari masuk lewat konten TikTok/IG, pemilihan persona, wizard 3 langkah, validasi input & consent, hingga 3 cabang hasil dan interaksi WhatsApp manual merujuk secara penuh pada diagram **`diagrams/user-flow.mmd`**.

## 3.4 Wireframe / Mockup
Desain wireframe/mockup belum dibuat secara terpisah (dilewati menuju implementasi komponen *mobile-first* Tailwind CSS mengikuti prinsip minim input, *single-column mobile layout*, dan standar aksesibilitas WCAG dasar).

---

# **BAB 4 — Kebutuhan Non-Fungsional**

## 4.1 Performa & Skalabilitas
* **Mobile-First & Kecepatan Muat:** Waktu muat halaman utama (*LCP*) **< 3 detik** pada simulasi jaringan 4G seluler; gambar galeri dioptimalkan dalam format WebP/AVIF melalui Netlify Static CDN.
* **Kesiapan Lonjakan Traffic (Viral TikTok/IG):** Halaman Beranda, Detail Rumah, dan Edukasi MDX dirender secara statis (SSG) dan disajikan melalui Edge CDN Netlify agar tahan lonjakan ribuan pengunjung bersamaan tanpa membebani Supabase Free Tier.
* **Kalkulasi Instan:** Interaksi slider pada Panel "Strategi Menutup Gap" dieksekusi di sisi klien dengan latensi < 50 ms tanpa memanggil API setiap geseran slider.

## 4.2 Keamanan & Privasi Data
* **Otorisasi & Kontrol Akses Database:** Semua tabel di Supabase PostgreSQL mengaktifkan **Row Level Security (RLS)** dengan kebijakan `DENY ALL` untuk peran publik (`anon` dan `authenticated`). Seluruh operasi baca/tulis database hanya diizinkan melalui Next.js Route Handlers menggunakan `SUPABASE_SERVICE_ROLE_KEY` di sisi server.
* **Enkripsi & Pemisahan PII (UU PDP):** Nomor WhatsApp, nama, dan email dienkripsi di lapisan aplikasi memakai **AES-256-GCM** sebelum disimpan ke `leads` dan `newsletter_subscribers`. Pencarian duplikasi/rate-check menggunakan hash deterministik (`SHA-256` dengan server salt). Tabel `anonymous_simulations` diisolasi total **tanpa foreign key** ke tabel PII dan hanya menyimpan rentang (*bracket*) gaji dan DSR.
* **Proteksi Anti-Bot & Rate Limiting:** Setiap permintaan ke `POST /api/simulations` dan `POST /api/newsletter` wajib menyertakan token **Cloudflare Turnstile** yang diverifikasi di sisi server serta dibatasi oleh *rate limiter* berbasis IP hash (maks. 10 permintaan/menit per IP).
* **Consent Eksplisit:** Checkbox persetujuan komunikasi tidak boleh dicentang secara default; server menolak permintaan bila `consent_given !== true`.

## 4.3 Ketersediaan & Keandalan Sistem
* **Konsistensi Perhitungan:** Rumus anuitas ditulis sebagai *pure function* tunggal (`src/lib/kpr/calculator.ts`) yang diimpor oleh Frontend dan Backend sehingga tidak terjadi selisih perhitungan antara Panel Gap dan hasil resmi API.
* **Audit Trail Consent:** Setiap pemberian maupun pencabutan persetujuan (unsubscribe) dicatat dengan timestamp UTC, `policy_version`, dan `ip_hash` di tabel `consent_logs`.
* **Mitigasi Free Tier Supabase Auto-Pause:** Karena Supabase Free Tier menonaktifkan proyek setelah 7 hari tanpa aktivitas, operasional produksi wajib memantau aktivitas mingguan atau menjadwalkan health-check ringan (serta siap upgrade ke Pro Tier saat volume lead meningkat).

---

# **BAB 5 — Desain Sistem & Integrasi**

## 5.1 Gambaran Umum Arsitektur
Aplikasi berjalan sebagai arsitektur fullstack modern di atas **Netlify** dan **Supabase**. Konten statis (Beranda, Detail Rumah, Edukasi MDX, gambar) disajikan langsung dari Netlify CDN. Saat pengguna menyelesaikan Wizard 3 Langkah (termasuk nomor WA wajib dan persetujuan UU PDP), frontend mengirimkan payload + token Turnstile ke Next.js Route Handler (Netlify Function) `POST /api/simulations`. Server memverifikasi keamanan, menghitung ulang KPR berdasarkan `config/kpr-config.json`, mengenkripsi PII, lalu menulis ke tabel PII (`leads`, `consent_logs`) dan tabel riset terisolasi (`anonymous_simulations`) secara terpisah, kemudian mengembalikan hasil lengkap beserta tautan `wa.me` *pre-filled* dinamis.

### Locked Tech Stack (Hasil Grill-Me Confirmation Gate v1.0)
| Layer | Teknologi Terkunci | Alasan Teknis |
| :--- | :--- | :--- |
| **Frontend** | Next.js (App Router, TypeScript) + Tailwind CSS + MDX | 1 codebase untuk SEO edukasi SSG, wizard mobile-first cepat, dan komponen interaktif JSX di dalam artikel. |
| **Backend / API** | Next.js Route Handlers (Netlify Functions) + Zod | Serverless gratis di Netlify Free Tier, validasi schema ketat, eksekusi kalkulasi & enkripsi server-side. |
| **Database & Storage** | Supabase (PostgreSQL Free Tier) + Netlify Static CDN | PostgreSQL dengan RLS ketat untuk isolasi PII vs Anonim; foto rumah di Netlify CDN untuk menghemat egress Supabase. |
| **Konfigurasi & Konten** | `config/kpr-config.json` + `content/edukasi/*.mdx` di Git | Zero-maintenance, bebas biaya CMS, aman dari salah input, dan versi konten/sumber statistik terekam di Git. |
| **Auth & Security** | Publik tanpa login + Cloudflare Turnstile + Rate Limiting + AES-256-GCM + Supabase RLS | Nol friksi bagi Gen Z dari TikTok/IG (< 2 menit), blokir spam bot gratis, dan patuh UU PDP. |
| **Deployment / Infra** | Netlify Free Tier (`@netlify/plugin-nextjs`) + GitHub CI/CD | Gratis, auto-deploy, HTTPS otomatis, dan tahan lonjakan traffic konten viral. |

### Komponen Utama
| Komponen | Mekanisme | Keterangan |
| :--- | :--- | :--- |
| **KPR Calculation Engine** | Pure TypeScript (`src/lib/kpr/calculator.ts`) | Menghitung plafon, anuitas fix, estimasi floating, DSR, gaji minimal, gap, biaya awal, dan catatan status kerja. |
| **WA Template Builder** | Server-side builder (`src/lib/kpr/wa-template.ts`) | Merakit URL `https://wa.me/<ADMIN_WA>?text=...` secara dinamis sesuai cabang (`Layak`/`Mepet`/`Belum Layak`) dan rekomendasi personal. |
| **PII Crypto & Consent Module** | Node.js `crypto` (AES-256-GCM + SHA-256) | Mengenkripsi nomor WA/nama/email sebelum masuk DB dan mencatat audit persetujuan ke `consent_logs`. |
| **MDX Education Renderer** | Next.js SSG + MDX | Merender artikel edukasi & halaman FLPP dengan komponen tooltip jargon dan sitasi sumber primer. |

### Skema ERD
Merujuk pada **`diagrams/erd.mmd`**.

### Diagram Arsitektur
Merujuk pada **`diagrams/system-architecture.mmd`**.

### Alur API / Sequence Flow
Merujuk pada **`diagrams/api-sequence-flow.mmd`**.

## 5.2 Integrasi dengan Sistem Lain
| Jalur | Tipe Integrasi | Data dan Perilaku |
| :--- | :--- | :--- |
| **Next.js API -> Supabase PostgreSQL** | HTTPS REST / Supabase JS (`service_role`) | Menyimpan `leads`, `newsletter_subscribers`, `consent_logs`, dan `anonymous_simulations`. Jika gagal DB, API mengembalikan `500` ramah dan tidak menampilkan status tersimpan palsu. |
| **Frontend & API -> Cloudflare Turnstile** | Client Widget + Server `siteverify` POST | Frontend mengambil token anti-bot; API memverifikasi token sebelum proses simpan. Jika gagal, kembalikan `403`. |
| **Frontend -> WhatsApp (`wa.me`)** | Client-side URL Redirect (Manual Send) | Membuka aplikasi/web WhatsApp dengan pesan *pre-filled* hasil simulasi. Tidak ada pengiriman pesan otomatis dari backend. |
| **Frontend -> GA4 / Plausible Analytics** | Client-side Event SDK | Mengirim 12 event funnel (`landing_view`, `persona_selected`, `sim_started`, `sim_step_completed`, `sim_completed`, `result_shown`, `gap_control_changed`, `resim_completed`, `cta_survey_click`, `lead_submitted`, `newsletter_subscribed`, `edu_article_view`). Dilarang mengirim PII atau gaji eksak. |

## 5.3 Batasan Teknologi & Asumsi Teknis
* **Zona Waktu:** Seluruh timestamp di database disimpan dalam format `timestamptz` (UTC) dan ditampilkan dalam WIB (`Asia/Jakarta`) pada laporan internal.
* **Placeholder Wajib Diisi Tim Sebelum Rilis Produksi:**
  | Item Placeholder | Status Saat Ini |
  | :--- | :--- |
  | Nama brand / platform | *TBD — wajib diisi tim* |
  | Nama proyek / perumahan Madyopuro | *TBD — wajib diisi tim* |
  | Spesifikasi unit resmi (LT/LB, kamar, legalitas SHM/HGB) | *TBD — wajib diisi tim* |
  | Bank mitra, suku bunga fix aktual & estimasi bunga floating | *Placeholder 9% fix / 11.5% floating — wajib diganti aktual* |
  | Kebijakan ambang DSR bank mitra | *Placeholder 30% Layak / 35% Mepet — wajib verifikasi* |
  | Foto & materi visual Rumah Madyopuro | *TBD — wajib disediakan tim* |
  | Nomor WhatsApp Admin tujuan `wa.me` | *TBD — wajib diisi di env/config* |
  | Rincian persentase biaya awal resmi (BPHTB, notaris, provisi, asuransi) | *Placeholder rentang — wajib verifikasi* |
  | Tautan sumber primer tiap statistik & syarat FLPP terbaru | *Wajib verifikasi (BPS, BI, Kementerian PKP / BP Tapera)* |

---

# **BAB 6 — Rencana Implementasi**

## 6.1 Prioritas Fitur
| Fase | Posisi dalam Jadwal | Milestone |
| :--- | :--- | :--- |
| **Fase 1 — Fondasi, Config & Database** | Minggu 1 | Setup Next.js + Tailwind + Netlify, `config/kpr-config.json`, migrasi Supabase + RLS, modul kalkulasi KPR + unit test QA. |
| **Fase 2 — Wizard, API & Halaman Hasil** | Minggu 2 | Landing page 3 persona, Wizard 3 langkah + Turnstile + Consent UU PDP, API `POST /api/simulations` + enkripsi PII, Halaman Hasil 3 cabang + Panel Gap + `wa.me` dinamis. |
| **Fase 3 — Konten MDX, Detail Rumah & Privasi** | Minggu 3 | Halaman Rumah Madyopuro, Hub Edukasi MDX + FLPP vs Komersial, Newsletter + Unsubscribe, Tentang/Disclaimer/Privasi, Integrasi 12 event Analytics. |
| **Fase 4 — SIT, Optimasi Performa & Rilis** | Minggu 4 | Eksekusi TSRD SIT (`docs/tsrd-sit.csv`), audit performa 4G (< 3 detik), pengisian seluruh placeholder aktual, dan *go-live* di Netlify. |

## 6.2 Peta Jalan Rilis & Linimasa Tingkat Tinggi
| Linimasa | Milestone Program | PIC |
| :--- | :--- | :--- |
| Minggu 1 | Kickoff, pengumpulan data placeholder resmi, setup repo & skema Supabase | Product Owner & Engineering |
| Minggu 2 | Demo internal Wizard + Kalkulasi + Hasil 3 Cabang + `wa.me` | Engineering |
| Minggu 3 | Review konten edukasi MDX, verifikasi tautan statistik, & review hukum UU PDP | Marketing, Legal & Engineering |
| Minggu 4 | Sign-off SIT/UAT, *production deploy* Netlify, & aktivasi dashboard analytics | QA, Engineering & Product Owner |

## 6.3 Dependensi & Ketergantungan
### 6.3.1 Dependensi Internal
* Kelengkapan data placeholder (Tabel Bagian 5.3) dari tim bisnis/marketing sebelum tahap UAT.
* Verifikasi tautan sumber primer statistik perumahan dan syarat FLPP terbaru oleh tim konten.
* Penyiapan akun Netlify Free Tier, Supabase Free Tier, Cloudflare Turnstile, dan GA4/Plausible.

### 6.3.2 Dependensi Eksternal
* Konfirmasi suku bunga aktual, skema *floating*, kebijakan DSR, dan estimasi biaya akad dari bank mitra.
* Dokumen legalitas dan spesifikasi resmi Rumah Madyopuro dari pengembang properti.

---

# **BAB 7 — Identifikasi Risiko & TSRD (MANDATORY — Constraint #8)**

## 7.1 Identifikasi Risiko (Bisnis, Teknis & Keamanan)
| Risiko | Kategori | Dampak | Mitigasi | Penanggung Jawab Rujukan |
| :--- | :--- | :--- | :--- | :--- |
| **Kebocoran Data PII (Nomor WA / Nama / Email) dari Database atau Analytics** | Keamanan — Kebocoran Data | Pelanggaran UU PDP, hilangnya kepercayaan Gen Z, sanksi hukum & reputasi. | Aktifkan RLS `DENY ALL` pada Supabase untuk `anon`/`authenticated`; akses hanya via `service_role` di API server; enkripsi kolom PII dengan AES-256-GCM; pisahkan total tabel `anonymous_simulations` tanpa FK; larang pengiriman PII/gaji eksak ke Analytics. | Tim Engineering & Legal |
| **Spam Bot / Flooding Endpoint Simulasi & Penyalahgunaan API** | Keamanan — Autentikasi/Otorisasi | Kuota Netlify Functions & Supabase Free Tier habis, data riset & tabel lead tercemar bot. | Terapkan verifikasi **Cloudflare Turnstile** di sisi server, *rate limiting* berbasis IP hash, validasi ketat schema Zod, dan batasi metode HTTP per route. | Tim Engineering |
| **Ketidakcocokan Rumus KPR / Hardcode Suku Bunga Usang / Duplikasi Submit** | Keamanan — Integritas Data | Estimasi cicilan menyesatkan pengunjung, menurunkan kredibilitas brand, data riset ganda. | Gunakan 1 *pure function* `calculator.ts` dengan unit test QA wajib; simpan seluruh parameter di `config/kpr-config.json` + tampilkan `TANGGAL_UPDATE_BUNGA`; terapkan disable tombol saat submit & deteksi duplikasi via `wa_number_hash` dalam jendela waktu singkat. | Tim Engineering & QA |
| **Promosi Rumah Bocor ke Halaman Belum Layak atau Klaim Persetujuan KPR** | Bisnis / Kepatuhan | Merusak posisi brand ("teman jujur, bukan sales") dan potensi keluhan konsumen. | Pisahkan komponen `ResultBelumLayak` secara tegas tanpa import komponen kartu properti; wajibkan Disclaimer & pengujian QA eksplisit pada TSRD. | Tim Produk & QA |
| **Supabase Free Tier Auto-Pause (Tidak Aktif > 7 Hari) atau Limit Egress** | Teknis / Operasional | API submit simulasi gagal (`503`) saat traffic tiba-tiba datang setelah periode sepi. | Simpan aset gambar di Netlify Static CDN (bukan Supabase Storage); pantau health-check rutin mingguan; siapkan jalur upgrade ke Supabase Pro saat lead rutin berjalan. | Tim Engineering |

## 7.2 TSRD (*Test Scenarios & Requirements Document* — Skema Baru SIT)
*Versi standalone siap import Google Sheets tersedia pada file `docs/tsrd-sit.csv`.*

- **Nama Aplikasi:** Website Simulasi KPR Gen Z — Rumah Madyopuro | **Versi:** 1.0 | **Platform:** Web (Mobile-First) | **Lingkungan:** SIT | **Tanggal Pengujian:** TBD

| No | Modul Name | Halaman | Requirement ID | Requirement | Jenis Flow | Test Data | Test Case ID | Action | Input | Expectation | Hasil | Jumlah Pengujian | Catatan PM |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Landing & Persona | Beranda | RQ 001 | Pemilihan Persona & Preset Simulasi | Happy Flow | Mengetahui apakah memilih persona mengarahkan ke wizard dengan preset sesuai | TC 001 | 1. Buka halaman Beranda di mobile<br>2. Pilih kartu "Duo Dual-Income"<br>3. Klik tombol "Cek kemampuanku" | Persona: Duo Dual-Income | Sistem mengarahkan ke `/simulasi?persona=duo_dual_income`, field penghasilan pendamping otomatis aktif, dan event `landing_view` + `persona_selected` terkirim | | v1 | |
| 2 | Landing & Persona | Beranda | RQ 001 | Pemilihan Persona & Preset Simulasi | Alternate Flow | Mengetahui apakah user bisa langsung klik CTA tanpa memilih kartu persona | TC 002 | 1. Buka halaman Beranda<br>2. Langsung klik CTA "Cek kemampuanku" | - | Sistem membuka `/simulasi` dengan preset default (penghasilan pendamping opsional) tanpa error | | v1 | |
| 3 | Wizard Simulasi | Simulasi Langkah 1-3 | RQ 002 | Validasi Input Form, Nomor WA Wajib & Consent UU PDP | Happy Flow | Mengetahui apakah form valid dengan WA & consent tercentang berhasil disubmit | TC 001 | 1. Isi Gaji Rp 12.000.000, status Karyawan Tetap<br>2. Isi Cicilan berjalan 0<br>3. Pilih DP 20%, Tenor 20 th, Bunga 9%<br>4. Isi WA `081234567890`<br>5. Centang checkbox persetujuan UU PDP<br>6. Klik "Lihat Hasilku" | Gaji: 12000000; Utang: 0; DP: 20%; Tenor: 20; Bunga: 9%; WA: 081234567890; Consent: true | API `POST /api/simulations` merespons `200 OK`, menyimpan lead terenkripsi + `consent_logs` + `anonymous_simulations` terpisah, dan menampilkan halaman hasil | | v1 | |
| 4 | Wizard Simulasi | Simulasi Langkah 3 | RQ 002 | Validasi Input Form, Nomor WA Wajib & Consent UU PDP | Exception Flow | Mengetahui respon sistem saat checkbox persetujuan UU PDP tidak dicentang | TC 002 | 1. Lengkapi semua input & nomor WA valid<br>2. Biarkan checkbox persetujuan kosong (default)<br>3. Klik "Lihat Hasilku" | Consent: false | Submit diblokir di frontend & ditolak `400 Bad Request` jika dikirim langsung ke API; pesan error ramah tampil dan input sebelumnya tidak terhapus | | v1 | |
| 5 | Wizard Simulasi | Simulasi Langkah 1 & 3 | RQ 002 | Validasi Input Form, Nomor WA Wajib & Consent UU PDP | Exception Flow | Mengetahui respon sistem saat gaji di luar batas wajar atau format WA tidak valid | TC 003 | 1. Isi Gaji Rp 500.000 atau Rp 300.000.000<br>2. Isi WA `12345`<br>3. Klik "Lanjut" / "Lihat Hasilku" | Gaji: 500000; WA: 12345 | Sistem menampilkan pesan validasi ramah per kolom (rentang gaji Rp 1 jt–200 jt; format nomor WhatsApp Indonesia) | | v1 | |
| 6 | Kalkulasi KPR | Hasil Simulasi | RQ 003 | Akurasi Rumus KPR, Klasifikasi DSR & Info Floating | Happy Flow | Mengetahui apakah kalkulasi cicilan & klasifikasi Layak cocok dengan acuan QA | TC 001 | 1. Submit simulasi dengan DP 20% (Rp 99,4 jt), Bunga 9%, Tenor 20 th, Gaji Rp 12 jt, Utang 0 | Harga: 497jt; DP: 20%; Bunga: 9%; Tenor: 20; Gaji: 12jt | Plafon Rp 397,6 jt, cicilan ≈ Rp 3,58 jt (toleransi pembulatan), DSR ≈ 29,81% -> klasifikasi **Layak**, tampil estimasi bunga floating & tanggal update bunga | | v1 | |
| 7 | Kalkulasi KPR | Hasil Simulasi | RQ 003 | Akurasi Rumus KPR, Klasifikasi DSR & Info Floating | Alternate Flow | Mengetahui apakah tenor 25 tahun & status kerja Freelance menampilkan hasil dan catatan kontekstual | TC 002 | 1. Submit simulasi DP 20%, Bunga 9%, Tenor 25 th, Gaji Rp 10,5 jt, Status Kerja: Freelance | DP: 20%; Tenor: 25; Gaji: 10,5jt; Status: Freelance | Cicilan ≈ Rp 3,34 jt, DSR ≈ 31,78% -> klasifikasi **Mepet**, tampil catatan risiko status Freelance tanpa mengubah ambang DSR inti | | v1 | |
| 8 | Kalkulasi KPR | Hasil Simulasi | RQ 003 | Akurasi Rumus KPR, Klasifikasi DSR & Info Floating | Exception Flow | Mengetahui respon sistem saat gaji Rp 3 juta (jauh di bawah gaji minimal) | TC 003 | 1. Submit simulasi DP 20%, Bunga 9%, Tenor 20 th, Gaji Rp 3 jt, Utang 0 | Gaji: 3jt; DP: 20%; Tenor: 20 | Klasifikasi **Belum Layak**, tidak terjadi *division by zero* atau angka negatif pada gap penghasilan | | v1 | |
| 9 | Hasil & WhatsApp | Hasil — Layak | RQ 004 | Cabang Hasil Layak & Redirect `wa.me` Pre-filled | Happy Flow | Mengetahui apakah cabang Layak menampilkan detail rumah dan redirect `wa.me` pre-filled personal | TC 001 | 1. Dapatkan hasil **Layak**<br>2. Periksa kartu Rumah Madyopuro & Disclaimer<br>3. Klik CTA "Jadwalkan Survei via WhatsApp" | Hasil: Layak | Tampil kartu rumah, tombol checklist KPR, disclaimer, dan tab baru membuka `wa.me` berisi ringkasan angka & rekomendasi personal (kirim manual oleh user) | | v1 | |
| 10 | Hasil & WhatsApp | Hasil — Layak | RQ 004 | Cabang Hasil Layak & Redirect `wa.me` Pre-filled | Alternate Flow | Mengetahui apakah hasil tetap dapat dibaca penuh di website jika user tidak klik WhatsApp | TC 002 | 1. Dapatkan hasil **Layak**<br>2. Jangan klik tombol WhatsApp<br>3. Gulir seluruh rincian & unduh checklist KPR | Aksi WA: tidak diklik | Seluruh angka cicilan, biaya awal, floating, dan checklist tetap dapat diakses penuh tanpa popup paksaan | | v1 | |
| 11 | Strategi Tutup Gap | Hasil — Mepet | RQ 005 | Panel Cara Menutup Gap Real-Time & Simulasi Ulang | Happy Flow | Mengetahui apakah perubahan slider DP/tenor di Panel Gap memperbarui hasil secara real-time | TC 001 | 1. Dapatkan hasil **Mepet** (mis. Gaji Rp 10,5 jt, tenor 20 th)<br>2. Naikkan DP menjadi 30% atau ubah tenor ke 25 th di Panel Gap | DP baru: 30%; Tenor: 25 | Cicilan & DSR berubah instan (< 50 ms) menjadi **Layak**, event `gap_control_changed` & `resim_completed` terkirim, template `wa.me` ikut terupdate | | v1 | |
| 12 | Hasil — Belum Layak | Hasil — Belum Layak | RQ 006 | Isolasi Promosi Rumah, Rencana 3-5 Tahun & Newsletter | Happy Flow | Mengetahui apakah halaman Belum Layak bebas promosi rumah dan menyediakan jalur persiapan | TC 001 | 1. Submit simulasi dengan Gaji Rp 5 jt (DSR > 35%)<br>2. Periksa seluruh komponen halaman hasil | Gaji: 5jt | Tampil pesan empatik, target DP/gaji, rencana 3–5 tahun, link FLPP vs Komersial, form opt-in newsletter; **0 kartu promosi/harga jual Rumah Madyopuro** | | v1 | |
| 13 | Hasil — Belum Layak | Hasil — Belum Layak | RQ 006 | Isolasi Promosi Rumah, Rencana 3-5 Tahun & Newsletter | Alternate Flow | Mengetahui apakah pendaftaran newsletter & mekanisme unsubscribe berfungsi | TC 002 | 1. Isi email/WA di form pengingat<br>2. Centang opt-in eksplisit & submit<br>3. Akses tautan `GET /api/unsubscribe?token=...` | Email: genz@example.com; Opt-in: true | Subscriber tersimpan aktif di `newsletter_subscribers` + `consent_logs`; saat link unsubscribe dibuka, status berubah `unsubscribed` dan `revoked_at` terisi | | v1 | |
| 14 | Keamanan & Privasi | API & Database | RQ 007 | Isolasi PII, Enkripsi WA, RLS Supabase & Anti-Bot | Happy Flow | Mengetahui apakah data WA terenkripsi di `leads` dan tidak ada PII di `anonymous_simulations` | TC 001 | 1. Submit simulasi valid<br>2. Inspeksi baris baru di `leads` dan `anonymous_simulations` via SQL Admin | WA: 081234567890; Gaji: 12jt | Kolom `wa_number_encrypted` tersimpan sebagai ciphertext AES-256-GCM; tabel `anonymous_simulations` hanya memuat `income_bracket` & `dsr_bracket` tanpa kolom WA/nama/`lead_id` | | v1 | |
| 15 | Keamanan & Privasi | API & Database | RQ 007 | Isolasi PII, Enkripsi WA, RLS Supabase & Anti-Bot | Exception Flow | Mengetahui respon sistem saat token Turnstile invalid, rate limit terlampaui, atau akses publik langsung ke tabel Supabase | TC 002 | 1. Kirim `POST /api/simulations` tanpa token Turnstile valid<br>2. Kirim > 10 request/menit dari IP sama<br>3. Coba `SELECT * FROM leads` memakai Supabase `anon` key | Token: invalid; Key: anon | API menolak dengan `403` (Turnstile gagal) / `429` (rate limit); query langsung dengan `anon` key mengembalikan `0 rows` / permission denied (RLS aktif) | | v1 | |
| 16 | Edukasi & Analytics | Hub Edukasi & FLPP | RQ 008 | Konten MDX Terverifikasi Sumber & Pelacakan 12 Event | Happy Flow | Mengetahui apakah halaman edukasi & FLPP memuat sumber primer dan event analytics bebas PII | TC 001 | 1. Buka `/flpp-vs-komersial` dan 1 artikel di `/edukasi`<br>2. Cek tooltip jargon, tautan sumber, dan payload network analytics | - | Tooltip `DSR`/`BPHTB` berfungsi, tautan sumber resmi + tanggal cek tampil, event `edu_article_view` terkirim tanpa PII atau gaji persis | | v1 | |

---

# **BAB 8 — Lampiran (Glosarium & Dokumen Referensi)**

## 8.1 Glosarium
| Istilah | Definisi Operasional |
| :--- | :--- |
| **BPHTB** | Bea Perolehan Hak atas Tanah dan Bangunan — pajak pembelian properti yang dibayar pembeli di luar DP. |
| **SLIK OJK** | Sistem Layanan Informasi Keuangan OJK (sebelumnya BI Checking) untuk melihat riwayat kredit calon debitur. |
| **SHM / HGB** | Sertifikat Hak Milik / Hak Guna Bangunan — status legalitas kepemilikan tanah dan bangunan. |
| **UU PDP** | Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi di Indonesia. |
| **RLS (*Row Level Security*)** | Fitur keamanan tingkat baris di PostgreSQL/Supabase untuk membatasi akses tabel berdasarkan peran. |
| **MDX** | Format konten yang menggabungkan Markdown dengan komponen JSX untuk artikel edukasi statis interaktif. |

## 8.2 Dokumen Referensi
1. **Brief Produk Awal:** *Website Simulasi KPR Gen Z — Rumah Madyopuro Rp 497 Juta* (Bagian 1–15).
2. **Kontrak Teknis AI Agent:** `AGENTS.md` (v1.0).
3. **TSRD Standalone (Google Sheets Ready):** `docs/tsrd-sit.csv` (Skema Baru SIT, 14 Kolom).
4. **4 Diagram Arsitektur & Alur Wajib:**
   - `diagrams/system-architecture.mmd`
   - `diagrams/erd.mmd`
   - `diagrams/user-flow.mmd`
   - `diagrams/api-sequence-flow.mmd`
