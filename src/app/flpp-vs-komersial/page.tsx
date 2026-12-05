import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink, Info } from "lucide-react";
import { EduArticleTracker } from "@/components/edukasi/EduArticleTracker";
import { JargonTooltip } from "@/components/ui/JargonTooltip";
import { formatRupiah, kprConfig } from "@/lib/kpr/config";

export const metadata: Metadata = {
  title: "FLPP vs KPR Komersial — Penjelasan Jujur",
  description:
    "Perbedaan jujur KPR Subsidi FLPP dan KPR Komersial, tautan sumber resmi BP Tapera, serta posisi Bumi Amartha.",
};

export default function FlppVsKomersialPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      <EduArticleTracker slug="flpp-vs-komersial" />

      <header className="space-y-3">
        <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-pink-50 text-pink-700">
          Artikel KPR • Dicek 3 Desember 2026
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 leading-tight">
          FLPP (Subsidi) vs KPR Komersial: Mana yang Cocok untuk Kondisimu?
        </h1>
        <p className="text-slate-600 leading-relaxed">
          Penting untuk jujur di awal:{" "}
          <strong>
            {kprConfig.brand.projectName} ({formatRupiah(kprConfig.property.hargaRumah)})
            berada di jalur KPR Komersial
          </strong>
          , bukan rumah subsidi <JargonTooltip term="FLPP" />. Kalau penghasilanmu masuk
          kriteria subsidi, kamu berhak tahu opsi FLPP terlebih dahulu.
        </p>
      </header>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-100 text-slate-800">
            <tr>
              <th className="p-3.5 font-bold">Aspek</th>
              <th className="p-3.5 font-bold">KPR Subsidi (FLPP)</th>
              <th className="p-3.5 font-bold">KPR Komersial (Bumi Amartha)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            <tr>
              <td className="p-3.5 font-semibold">Suku Bunga</td>
              <td className="p-3.5">Tetap (fix) 5% sepanjang tenor sesuai ketentuan pemerintah.</td>
              <td className="p-3.5">
                Fix promo 1–5 tahun (mis. {kprConfig.kpr.bungaDefaultPersen}%), lalu{" "}
                <JargonTooltip term="Floating" /> mengikuti pasar.
              </td>
            </tr>
            <tr>
              <td className="p-3.5 font-semibold">Batas Penghasilan &amp; Harga</td>
              <td className="p-3.5">
                Diatur ketat oleh pemerintah (berubah mengikuti regulasi terbaru Kementerian PKP / BP Tapera).
              </td>
              <td className="p-3.5">
                Tidak ada batas atas penghasilan; kelayakan dinilai dari <JargonTooltip term="DSR" /> &amp;{" "}
                <JargonTooltip term="SLIK" />.
              </td>
            </tr>
            <tr>
              <td className="p-3.5 font-semibold">Fleksibilitas Unit &amp; Lokasi</td>
              <td className="p-3.5">Terbatas pada pengembang &amp; lokasi terdaftar program subsidi.</td>
              <td className="p-3.5">Lebih fleksibel, termasuk hunian 2 lantai seperti Bumi Amartha.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-sm text-amber-950 flex gap-3">
        <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-2">
          <p className="font-bold">Verifikasi Syarat Resmi Terbaru (Tanggal Cek: 3 Desember 2026)</p>
          <p className="text-xs leading-relaxed">
            Batas gaji penerima FLPP dan batas harga rumah subsidi per wilayah dapat berubah
            sewaktu-waktu. Selalu cek aturan paling mutakhir langsung di portal resmi pemerintah:
          </p>
          <div className="pt-1">
            <a
              href="https://tapera.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-amber-900 underline"
            >
              Portal Resmi BP Tapera <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/simulasi"
          className="min-h-[48px] inline-flex items-center justify-center bg-pink-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-pink-700 transition-colors"
        >
          Cek Simulasi KPR Komersial Rp 497 Jt
        </Link>
        <Link
          href="/edukasi"
          className="min-h-[48px] inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold text-sm hover:border-pink-600 transition-colors"
        >
          Lihat Artikel Lain
        </Link>
      </div>
    </div>
  );
}
