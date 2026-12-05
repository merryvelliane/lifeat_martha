"use client";

import Link from "next/link";
import { KprCalculationResult } from "@/lib/kpr/calculator";
import { formatPersen, formatRupiah, PersonaCode } from "@/lib/kpr/config";
import { JargonTooltip } from "@/components/ui/JargonTooltip";
import { trackEvent } from "@/lib/analytics";

/**
 * HARD CONSTRAINT:
 * Halaman Belum Layak DILARANG menampilkan kartu promosi, foto, harga jual,
 * atau nama perumahan. Fokus penuh pada empati, simulasi nabung bulanan konkret,
 * dan edukasi FLPP vs Komersial.
 */
interface ResultBelumLayakProps {
  result: KprCalculationResult;
  personaCode: PersonaCode;
  waUrl: string;
}

export function ResultBelumLayak({
  result,
  waUrl,
}: ResultBelumLayakProps) {
  const nabungPerBulan = Math.max(200_000, Math.round(result.penghasilanTotal * 0.2));
  const targetDp10 = Math.round(result.hargaRumah * 0.1);
  const totalBulan = Math.max(6, Math.ceil(targetDp10 / nabungPerBulan));
  const tahun = Math.floor(totalBulan / 12);
  const sisaBulan = totalBulan % 12;
  const durasiTeks =
    tahun > 0
      ? sisaBulan > 0
        ? `~${tahun} tahun ${sisaBulan} bulan`
        : `~${tahun} tahun`
      : `~${totalBulan} bulan`;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
        <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-md border border-slate-300 text-slate-600">
          Belum untuk sekarang
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Belum pas hari ini, tapi jalannya tetap bisa kita susun.
        </h1>
        <p className="text-base text-slate-700 leading-relaxed">
          Dengan kondisi sekarang, porsi cicilan ada di{" "}
          <strong className="tabular-nums text-slate-900">
            {formatPersen(result.dsrPercent)}
          </strong>{" "}
          dari penghasilan (<JargonTooltip term="DSR" />). Kita nggak mau kamu memaksakan cicilan yang bikin napas sesak. Mari pecah jadi langkah kecil yang realistis.
        </p>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
        <h2 className="text-lg font-bold text-slate-900">
          Langkah paling mungkin yang bisa kamu mulai bulan ini
        </h2>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              Sisihkan rutin (20% penghasilan)
            </p>
            <p className="text-xl font-extrabold tabular-nums text-pink-600">
              {formatRupiah(nabungPerBulan)}/bulan
            </p>
            <p className="text-xs text-slate-600">
              Angka ringan agar kebutuhan harian tetap aman.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              Estimasi waktu kumpulkan DP awal (10%)
            </p>
            <p className="text-xl font-extrabold tabular-nums text-slate-900">
              {durasiTeks}
            </p>
            <p className="text-xs text-slate-600 tabular-nums">
              Target DP awal (10%): {formatRupiah(targetDp10)}
            </p>
          </div>
        </div>

        <div className="space-y-2 text-sm text-slate-700 pt-1">
          <p className="font-bold text-slate-900">Cara mempercepat waktu tunggu:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li>
              <strong className="text-slate-900">Rapikan cicilan &amp; paylater:</strong>{" "}
              Pastikan catatan <JargonTooltip term="SLIK" /> bersih sambil rutin menabung tiap gajian.
            </li>
            <li>
              <strong className="text-slate-900">Gabung penghasilan (joint income):</strong>{" "}
              Menggabungkan gaji bersama pasangan bisa memangkas waktu persiapan lebih dari separuhnya.
            </li>
            <li>
              <strong className="text-slate-900">Pertimbangkan jalur subsidi:</strong>{" "}
              <Link
                href="/flpp-vs-komersial"
                className="underline font-semibold text-pink-600 hover:text-pink-700"
              >
                Baca: FLPP vs KPR komersial, apa bedanya?
              </Link>
            </li>
          </ul>
        </div>

        {result.employmentNote.level === "caution" && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 leading-relaxed">
            <strong className="text-slate-900 block mb-0.5">{result.employmentNote.title}</strong>
            {result.employmentNote.message}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-slate-200">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("lead_submitted", { hasil: "belum_layak", channel: "wa_me" })
            }
            className="min-h-[48px] flex-1 inline-flex items-center justify-center bg-pink-600 text-white py-3 px-5 rounded-xl font-bold text-sm hover:bg-pink-700 transition-colors"
          >
            Konsultasi WhatsApp terkait rumah &amp; survei
          </a>
          <Link
            href="/simulasi"
            className="min-h-[48px] inline-flex items-center justify-center border border-slate-300 bg-white text-slate-800 py-3 px-5 rounded-xl font-semibold text-sm hover:border-pink-600 transition-colors"
          >
            Simulasi Ulang
          </Link>
        </div>
      </div>
    </div>
  );
}
