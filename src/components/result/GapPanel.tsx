"use client";

import { useState } from "react";
import {
  calculateKpr,
  KprCalculationInput,
  KprCalculationResult,
} from "@/lib/kpr/calculator";
import {
  formatPersen,
  formatRupiah,
  kprConfig,
  TenorYears,
} from "@/lib/kpr/config";
import { trackEvent } from "@/lib/analytics";

interface GapPanelProps {
  initialInput: KprCalculationInput;
  onApplyScenario: (
    nextInput: KprCalculationInput,
    nextResult: KprCalculationResult
  ) => void;
}

export function GapPanel({ initialInput, onApplyScenario }: GapPanelProps) {
  const [dpAmount, setDpAmount] = useState(initialInput.dpAmount);
  const [tenorYears, setTenorYears] = useState<TenorYears>(initialInput.tenorYears);
  const [coApplicantSalary, setCoApplicantSalary] = useState(
    initialInput.coApplicantSalary
  );
  const [existingMonthlyDebt, setExistingMonthlyDebt] = useState(
    initialInput.existingMonthlyDebt
  );

  const basePrice =
    initialInput.targetHousePrice && initialInput.targetHousePrice > 0
      ? initialInput.targetHousePrice
      : kprConfig.property.hargaRumah;

  const previewInput: KprCalculationInput = {
    ...initialInput,
    targetHousePrice: basePrice,
    dpAmount,
    tenorYears,
    coApplicantSalary,
    existingMonthlyDebt,
  };
  const preview = calculateKpr(previewInput);

  const dpPct = Math.round((dpAmount / basePrice) * 100);

  const notifyChange = (control: string) => {
    trackEvent("gap_control_changed", { control });
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h2 className="font-bold text-lg text-slate-900">Cara Menutup Gap</h2>
          <p className="text-xs text-slate-600 mt-0.5">
            {preview.resultCategory === "layak"
              ? "Nah, dengan skenario ini angkanya masuk."
              : "Belum masuk, tapi lebih dekat."}
          </p>
        </div>
        <div className="text-right">
          <p className="text-base font-extrabold tabular-nums text-slate-900">
            {formatRupiah(preview.cicilanBulanan)}/bln
          </p>
          <p className="text-xs font-semibold tabular-nums text-slate-600">
            DSR {formatPersen(preview.dsrPercent)}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Tambah DP ({dpPct}%)</span>
            <span className="tabular-nums">{formatRupiah(dpAmount)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={60}
            value={dpPct}
            onChange={(e) => {
              const pct = Number(e.target.value);
              setDpAmount(Math.round((basePrice * pct) / 100));
              notifyChange("dp");
            }}
            className="w-full accent-pink-600"
          />
        </div>

        <div>
          <span className="block text-xs font-semibold text-slate-700 mb-1.5">
            Perpanjang tenor
          </span>
          <div className="grid grid-cols-4 gap-2">
            {kprConfig.kpr.tenorOptions.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTenorYears(t);
                  notifyChange("tenor");
                }}
                className={`min-h-[44px] rounded-xl text-xs font-bold border transition-colors ${
                  tenorYears === t
                    ? "bg-pink-600 text-white border-pink-600"
                    : "bg-white text-slate-700 border-slate-300"
                }`}
              >
                {t} th
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            Cicilan jadi lebih ringan, tapi total bunga yang dibayar lebih besar.
          </p>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
            <span>Gabung penghasilan pendamping</span>
            <span className="tabular-nums">{formatRupiah(coApplicantSalary)}/bln</span>
          </div>
          <input
            type="range"
            min={0}
            max={15_000_000}
            step={500_000}
            value={Math.min(coApplicantSalary, 15_000_000)}
            onChange={(e) => {
              setCoApplicantSalary(Number(e.target.value));
              notifyChange("co_applicant");
            }}
            className="w-full accent-pink-600"
          />
        </div>

        {initialInput.existingMonthlyDebt > 0 && (
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>Lunasi cicilan berjalan</span>
              <span className="tabular-nums">Sisa {formatRupiah(existingMonthlyDebt)}/bln</span>
            </div>
            <input
              type="range"
              min={0}
              max={initialInput.existingMonthlyDebt}
              step={250_000}
              value={existingMonthlyDebt}
              onChange={(e) => {
                setExistingMonthlyDebt(Number(e.target.value));
                notifyChange("debt");
              }}
              className="w-full accent-pink-600"
            />
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          trackEvent("resim_completed", {
            hasil: preview.resultCategory,
          });
          onApplyScenario(previewInput, preview);
        }}
        className="w-full min-h-[44px] bg-slate-900 text-white py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors"
      >
        Terapkan Skenario Ini &amp; Perbarui Hasil
      </button>
    </div>
  );
}
