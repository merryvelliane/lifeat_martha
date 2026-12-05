import Link from "next/link";
import { PersonaSelector } from "@/components/landing/PersonaSelector";
import { formatRupiah, kprConfig } from "@/lib/kpr/config";

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 pt-8 sm:pt-12 pb-4 space-y-16 sm:space-y-20">
      {/* Section 1: Focused, Attractive Hero with Martha */}
      <section className="grid gap-8 md:grid-cols-12 items-center">
        <div className="md:col-span-7 space-y-5">
          <p className="text-sm font-semibold text-pink-600">
            Aku Martha, teman hitung-hitunganmu.
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
            Skeptis bisa beli rumah?
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
            Wajar. Daripada cuma kepikiran, yuk hitung bareng dan lihat langkah apa yang bisa kita ambil supaya rumahnya makin dekat.
          </p>
          <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/simulasi"
              className="min-h-[48px] inline-flex items-center justify-center bg-pink-600 text-white px-7 py-3 rounded-xl font-bold text-base hover:bg-pink-700 transition-colors"
            >
              Cek kemampuanku
            </Link>
            <a
              href="#section-persona"
              className="min-h-[48px] inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm hover:border-pink-600 transition-colors"
            >
              Pilih situasiku dulu
            </a>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center md:justify-end">
          <div className="w-full max-w-[340px] rounded-2xl overflow-hidden border border-slate-200 bg-white">
            <img
              src="/images/martha-avatar.jpg"
              alt="Martha, teman hitung-hitungan KPR untuk Gen Z"
              width={680}
              height={680}
              fetchPriority="high"
              className="w-full aspect-square object-cover block"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Persona Selector */}
      <section id="section-persona" className="space-y-6 pt-8 border-t border-slate-200">
        <div className="max-w-2xl space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Kamu yang mana?
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Pilih satu biar isian awalnya lebih pas dengan kondisimu sekarang.
          </p>
        </div>
        <PersonaSelector />
      </section>

      {/* Section 3: Artikel Pilihan (After Persona) */}
      <section className="space-y-6 pt-8 border-t border-slate-200">
        <div className="max-w-2xl space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Artikel Pilihan
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Bacaan singkat biar kamu paham aturan main KPR sebelum ketemu bank.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Link
            href="/flpp-vs-komersial"
            className="rounded-xl border border-slate-200 bg-white p-5 hover:border-pink-600 transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="text-xs font-bold text-pink-600">Wajib Baca</span>
              <h3 className="font-bold text-base text-slate-900 leading-snug">
                FLPP vs KPR Komersial, apa bedanya?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Syarat subsidi pemerintah, suku bunga fix 5% vs komersial, dan jalur mana yang pas buat gajimu.
              </p>
            </div>
            <span className="text-xs font-bold text-slate-900 underline">Baca artikel</span>
          </Link>

          <Link
            href="/edukasi/biaya-awal-kpr-bphtb-notaris"
            className="rounded-xl border border-slate-200 bg-white p-5 hover:border-pink-600 transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-500">Dasar KPR</span>
              <h3 className="font-bold text-base text-slate-900 leading-snug">
                Biaya awal di luar DP: BPHTB, notaris, provisi
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Kenapa uang DP saja belum cukup saat akad, dan cara menyiapkan cadangan 5% sampai 8%.
              </p>
            </div>
            <span className="text-xs font-bold text-slate-900 underline">Baca artikel</span>
          </Link>

          <Link
            href="/edukasi/strategi-duo-dual-income-kpr"
            className="rounded-xl border border-slate-200 bg-white p-5 hover:border-pink-600 transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-500">Strategi Cicilan</span>
              <h3 className="font-bold text-base text-slate-900 leading-snug">
                Strategi gabung penghasilan &amp; hadapi bunga floating
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Cara menjaga DSR tetap aman supaya cashflow rumah tangga nggak kaget di tahun ke-4.
              </p>
            </div>
            <span className="text-xs font-bold text-slate-900 underline">Baca artikel</span>
          </Link>
        </div>
      </section>

      {/* Section 4: Promosi Bumi Amartha Tipe 50 */}
      <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden grid md:grid-cols-12">
        <div className="md:col-span-5 bg-slate-100">
          <img
            src="/images/bumi-amartha.jpg"
            alt="Fasad perumahan Bumi Amartha tipe 50"
            width={720}
            height={900}
            className="w-full h-72 md:h-full object-cover block"
          />
        </div>
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-bold text-pink-600 uppercase tracking-wide">
              Studi Kasus Rumah Pertama
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {kprConfig.brand.projectName}
            </h2>
            <p className="text-xl font-extrabold tabular-nums text-slate-900">
              {formatRupiah(kprConfig.property.hargaRumah)}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Hunian modern 2 lantai untuk keluarga muda. Kamu bisa pakai unit ini sebagai contoh hitungan awal, atau masukkan harga rumah incaranmu sendiri di langkah pertama.
            </p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs border-y border-slate-200 py-4">
            <div>
              <dt className="text-slate-500">Tipe Unit</dt>
              <dd className="font-bold text-sm text-slate-900 mt-0.5">Tipe 50 (2 Lantai)</dd>
            </div>
            <div>
              <dt className="text-slate-500">Contoh DP 20%</dt>
              <dd className="font-bold text-sm tabular-nums text-slate-900 mt-0.5">
                {formatRupiah(kprConfig.property.hargaRumah * 0.2)}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Jalur KPR</dt>
              <dd className="font-bold text-sm text-slate-900 mt-0.5">KPR Komersial</dd>
            </div>
          </dl>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/simulasi"
              className="min-h-[48px] inline-flex items-center justify-center bg-pink-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-pink-700 transition-colors"
            >
              Hitung cicilan Bumi Amartha
            </Link>
            <Link
              href="/rumah-madyopuro"
              className="min-h-[48px] inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm hover:border-pink-600 transition-colors"
            >
              Lihat detail unit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
