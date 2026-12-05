"use client";

import { useState } from "react";
import { HelpCircle } from "lucide-react";

const JARGON_DEFINITIONS: Record<string, string> = {
  DSR: "Debt Service Ratio: persentase total cicilan bulanan (KPR + utang berjalan) dibagi total penghasilan bersih. Bank umumnya menganggap aman di bawah 30%–35%.",
  SLIK: "SLIK OJK (dulu BI Checking): catatan riwayat kredit dan paylater kamu di sistem perbankan Indonesia.",
  BPHTB: "Bea Perolehan Hak atas Tanah dan Bangunan: pajak pembelian rumah yang dibayar pembeli di luar uang muka (DP).",
  FLPP: "Fasilitas Likuiditas Pembiayaan Perumahan: program KPR subsidi pemerintah dengan syarat batas gaji & batas harga tertentu.",
  Floating: "Bunga mengambang yang mengikuti suku bunga pasar setelah masa bunga promo (fix) 1–5 tahun berakhir.",
};

interface JargonTooltipProps {
  term: keyof typeof JARGON_DEFINITIONS | string;
  customText?: string;
}

export function JargonTooltip({ term, customText }: JargonTooltipProps) {
  const [open, setOpen] = useState(false);
  const definition =
    customText ||
    JARGON_DEFINITIONS[term] ||
    "Istilah perbankan yang memengaruhi penilaian KPR.";

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 180)}
        className="inline-flex items-center gap-1 font-semibold text-emerald-700 underline decoration-dotted underline-offset-2 hover:text-emerald-900"
        aria-expanded={open}
      >
        <span>{term}</span>
        <HelpCircle className="w-3.5 h-3.5" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 rounded-xl bg-slate-900 text-white text-xs leading-relaxed p-3 shadow-xl font-normal text-left"
        >
          <strong className="block mb-1 text-emerald-300">{term}</strong>
          {definition}
        </span>
      )}
    </span>
  );
}
