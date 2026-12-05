import Link from "next/link";
import type { Metadata } from "next";
import { Clock, Home, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Bumi Amartha — Rumah Tenang di Tengah Berisiknya Kota",
  description:
    "Hunian modern 2 lantai di Jl. Mayjen Sungkono, Kota Malang. Kenali tipe rumah, spesifikasi bangunan, dan akses sekitar Bumi Amartha.",
};

const TIPE_RUMAH = [
  {
    nama: "Tipe 50",
    lantai: "2 Lantai",
    carport: "1 Mobil",
    taman: "Taman depan",
    denah1: "Carport, taman kecil, ruang tamu & dapur, kamar mandi",
    denah2: "Kamar tidur, area terbuka / balkon",
  },
  {
    nama: "Tipe 70",
    lantai: "2 Lantai",
    carport: "1 Mobil",
    taman: "Taman depan",
    denah1: "Carport, taman kecil, ruang tamu & dapur, kamar mandi",
    denah2: "Kamar tidur, area terbuka / balkon",
  },
];

const SPESIFIKASI_BANGUNAN = [
  { label: "Pondasi", value: "Footplat" },
  { label: "Struktur", value: "Beton bertulang" },
  { label: "Dinding", value: "Bata ringan" },
  { label: "Finishing", value: "Cat (Ex Jotun)" },
  { label: "Rangka Atap", value: "Galvalum" },
  { label: "Atap", value: "Genteng beton flat" },
  { label: "Plafon", value: "Gypsum board" },
  { label: "Kusen", value: "Aluminium" },
  { label: "Pintu Utama", value: "Panel kayu" },
  { label: "Pintu Kamar", value: "Double triplek" },
  { label: "Pintu Kamar Mandi", value: "Aluminium" },
  { label: "Lantai Utama", value: "Granite tile 60x60" },
  { label: "Lantai Kamar Mandi", value: "Keramik 25x25" },
  { label: "Dinding Kamar Mandi", value: "Keramik 25x40" },
  { label: "Closet", value: "Jongkok dan duduk (Ex American Standard)" },
  { label: "Air & Listrik", value: "PDAM & 1.300 Watt" },
];

const AKSES_LOKASI = [
  { waktu: "3 menit", tempat: "Dispenduk" },
  { waktu: "4 menit", tempat: "RSUD Malang" },
  { waktu: "4 menit", tempat: "Terminal Hamid Rusdi" },
  { waktu: "5 menit", tempat: "Pasar Gadang" },
  { waktu: "10 menit", tempat: "Pusat Kota Malang" },
  { waktu: "15 menit", tempat: "Tol Malang Kota" },
];

export default function BumiAmarthaDetailPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-12">
      {/* Intro Soft-Selling */}
      <header className="grid gap-8 md:grid-cols-12 items-center">
        <div className="md:col-span-7 space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-600 uppercase tracking-wide">
            <MapPin className="w-4 h-4" aria-hidden="true" /> Kedungkandang, Kota Malang
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Rumah Tenang di Tengah Berisiknya Kota
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            <strong>Bumi Amartha</strong> adalah hunian modern 2 lantai dengan lingkungan yang nyaman dan akses strategis di kawasan Kota Malang. Dirancang untuk memberikan ketenangan, kenyamanan, dan kemudahan bagi keluarga.
          </p>
          <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 text-sm text-slate-700 leading-relaxed">
            <p className="font-bold text-slate-900">Penawaran Promo: Rp 497 juta, ALL IN (Tinggal Terima Beres)</p>
            <p className="text-xs text-slate-600 mt-1">
              Sudah termasuk SHM, AJB, BPHTB, dan Biaya Notaris. Mau tahu apakah angkanya pas dengan kondisi keuanganmu? Coba hitung santai dulu bersama Martha.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/simulasi"
              className="min-h-[48px] inline-flex items-center justify-center bg-pink-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-pink-700 transition-colors"
            >
              Hitung simulasi KPR bareng Martha
            </Link>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
            <img
              src="/images/bumi-amartha.jpg"
              alt="Fasad perumahan Bumi Amartha"
              width={720}
              height={900}
              className="w-full h-80 sm:h-96 object-cover block"
            />
          </div>
        </div>
      </header>

      {/* Pilihan Tipe Rumah */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">Pilihan Tipe Hunian (2 Lantai)</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {TIPE_RUMAH.map((t) => (
            <div
              key={t.nama}
              className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-slate-900">{t.nama}</h3>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                  <Home className="w-3.5 h-3.5" aria-hidden="true" /> {t.lantai}
                </span>
              </div>
              <ul className="text-sm text-slate-600 space-y-1.5">
                <li><strong>Fasilitas luar:</strong> {t.carport}, {t.taman}</li>
                <li><strong>Lantai 1:</strong> {t.denah1}</li>
                <li><strong>Lantai 2:</strong> {t.denah2}</li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Akses & Lokasi */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-slate-900">Lokasi &amp; Akses Sekitar</h2>
          <p className="text-sm text-slate-600">
            <strong>Lokasi Proyek &amp; Marketing Gallery:</strong> Jl. Mayjen Sungkono, Arjowinangun, Kec. Kedungkandang, Kota Malang
          </p>
          <p className="text-xs text-slate-500">
            <strong>Head Office:</strong> RUKO No. 3, Perum Bumi Rajasa, Jl. Rajasa, Bumi Ayu, Kedungkandang, Kota Malang
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {AKSES_LOKASI.map((a) => (
            <div key={a.tempat} className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-pink-600 shrink-0" aria-hidden="true" />
              <div className="text-xs">
                <strong className="block text-slate-900">{a.waktu}</strong>
                <span className="text-slate-600">{a.tempat}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Spesifikasi Bangunan */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">Spesifikasi Bangunan</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {SPESIFIKASI_BANGUNAN.map((s) => (
            <div key={s.label} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-slate-500 block">{s.label}</span>
              <strong className="text-slate-900 mt-0.5 block">{s.value}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
