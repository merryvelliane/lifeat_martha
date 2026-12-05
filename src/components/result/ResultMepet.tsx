"use client";

import Link from "next/link";
import {
  KprCalculationInput,
  KprCalculationResult,
} from "@/lib/kpr/calculator";
import { formatPersen, formatRupiah, kprConfig } from "@/lib/kpr/config";
import { GapPanel } from "./GapPanel";
import { JargonTooltip } from "@/components/ui/JargonTooltip";
import { trackEvent } from "@/lib/analytics";

interface ResultMepetProps {
  input: KprCalculationInput;
  result: KprCalculationResult;
  waUrl: string;
  onApplyScenario: (
    nextInput: KprCalculationInput,
    nextResult: KprCalculationResult
  ) => void;
}

export function ResultMepet({
  input,
  result,
  waUrl,
  onApplyScenario,
}: ResultMepetProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
        <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-md bg-amber-400 text-slate-900">
          Mepet
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Mepet, tapi masih ada jalan.
        </h1>
        <p className="text-base text-slate-700 leading-relaxed">
          <JargonTooltip term="DSR" />-mu{" "}
          <strong className="tabular-nums text-slate-900">
            {formatPersen(result.dsrPercent)}
          </strong>
          , sedikit di atas batas nyaman {kprConfig.kpr.dsrLayakPersen}%. Kurang sekitar{" "}
          <strong className="tabular-nums text-slate-900">
            {formatRupiah(result.gapPenghasilan)}/bulan
          </strong>{" "}
          lagi. Coba mainkan opsi di bawah, hasilnya berubah langsung.
        </p>
      </div>

      {result.employmentNote.level === "caution" && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600 leading-relaxed">
          <strong className="text-slate-900 block mb-0.5">{result.employmentNote.title}</strong>
          {result.employmentNote.message}
        </div>
      )}

      <GapPanel initialInput={input} onApplyScenario={onApplyScenario} />

      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("lead_submitted", { hasil: "mepet", channel: "wa_me" })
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
  );
}
