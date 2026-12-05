"use client";

import Link from "next/link";
import { KprCalculationResult } from "@/lib/kpr/calculator";
import { formatPersen, formatRupiah, kprConfig } from "@/lib/kpr/config";
import { JargonTooltip } from "@/components/ui/JargonTooltip";
import { trackEvent } from "@/lib/analytics";

interface ResultLayakProps {
  result: KprCalculationResult;
  waUrl: string;
}

export function ResultLayak({ result, waUrl }: ResultLayakProps) {
  const isCustomPrice = result.hargaRumah !== kprConfig.property.hargaRumah;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
        <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-md bg-emerald-600 text-white">
          Layak
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Angkanya terlihat masuk.
        </h1>
        <p className="text-base text-slate-700 leading-relaxed">
          Cicilannya sekitar{" "}
          <strong className="tabular-nums text-slate-900">
            {formatRupiah(result.cicilanBulanan)}/bulan
          </strong>
          , atau{" "}
          <strong className="tabular-nums text-slate-900">
            {formatPersen(result.dsrPercent)}
          </strong>{" "}
          dari penghasilanmu (<JargonTooltip term="DSR" />). Bank biasanya nyaman di bawah{" "}
          {kprConfig.kpr.dsrLayakPersen}%.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-1.5">
          <p className="text-xs font-semibold text-slate-500">Biaya awal di luar DP</p>
          <p className="text-lg font-bold tabular-nums text-slate-900">
            {formatRupiah(result.biayaAwalMin)} sampai {formatRupiah(result.biayaAwalMax)}
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            Di luar DP, siapkan juga biaya awal: pajak pembelian (<JargonTooltip term="BPHTB" />), notaris, provisi, dan asuransi.
          </p>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-1.5">
          <p className="text-xs font-semibold text-slate-500">
            Perkiraan setelah masa fix ({formatPersen(result.floatingInterestRatePercent)})
          </p>
          <p className="text-lg font-bold tabular-nums text-slate-900">
            {formatRupiah(result.cicilanFloatingEstimasi)}/bulan
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            Bunga bisa berubah setelah masa fix berakhir (<JargonTooltip term="Floating" />). Kalau naik ke {formatPersen(result.floatingInterestRatePercent)}, cicilanmu jadi sekitar angka ini.
          </p>
        </div>
      </div>

      {result.employmentNote.level === "caution" && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600 leading-relaxed">
          <strong className="text-slate-900 block mb-0.5">{result.employmentNote.title}</strong>
          {result.employmentNote.message}
        </div>
      )}

      {/* Bumi Amartha Promo Card (Selalu tampil di Layak, termasuk untuk harga rumah kustom) */}
      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden grid sm:grid-cols-12">
        <div className="sm:col-span-5 bg-slate-100">
          <img
            src="/images/bumi-amartha.jpg"
            alt="Bumi Amartha tipe 50"
            width={480}
            height={600}
            className="w-full h-56 sm:h-full object-cover block"
          />
        </div>
        <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-pink-600">Rekomendasi unit untuk kamu</p>
            <h2 className="text-xl font-extrabold text-slate-900">
              {kprConfig.brand.projectName}
            </h2>
            <p className="text-base font-bold tabular-nums text-slate-900">
              {formatRupiah(kprConfig.property.hargaRumah)}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isCustomPrice
                ? `Selain rumah incaranmu (${formatRupiah(result.hargaRumah)}), kamu juga bisa pertimbangkan Bumi Amartha tipe 50 seharga Rp 497 juta untuk dijadwalkan survei.`
                : "Dengan profil keuanganmu saat ini, Bumi Amartha tipe 50 siap kamu cek langsung ke lokasi."}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("cta_survey_click", { hasil: "layak" });
                trackEvent("lead_submitted", { hasil: "layak", channel: "wa_me" });
              }}
              className="min-h-[48px] w-full inline-flex items-center justify-center bg-pink-600 text-white px-5 py-3 rounded-xl font-bold text-sm hover:bg-pink-700 transition-colors"
            >
              Konsultasi WhatsApp terkait rumah &amp; survei
            </a>
            <Link
              href="/simulasi"
              className="min-h-[44px] w-full inline-flex items-center justify-center border border-slate-300 bg-white text-slate-800 px-5 py-2.5 rounded-xl font-semibold text-sm hover:border-pink-600 transition-colors"
            >
              Simulasi Ulang
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
