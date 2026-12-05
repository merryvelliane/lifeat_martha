import { Info } from "lucide-react";
import { kprConfig } from "@/lib/kpr/config";

export function DisclaimerBanner() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-4 text-xs text-slate-600 leading-relaxed flex gap-3">
      <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
      <div className="space-y-1">
        <p>
          <strong className="text-slate-800">Disclaimer:</strong> Ini estimasi
          awal berdasarkan asumsi suku bunga fix {kprConfig.kpr.bungaDefaultPersen}%
          &amp; estimasi floating {kprConfig.kpr.bungaFloatingEstimasiPersen}% (update{" "}
          <strong>{kprConfig.kpr.tanggalUpdateBunga}</strong>). Simulasi ini{" "}
          <strong>bukan persetujuan atau penawaran resmi bank</strong>, dan bukan
          nasihat keuangan. Keputusan akhir persetujuan KPR sepenuhnya ada di pihak bank.
        </p>
        <p className="text-slate-500">{kprConfig.kpr.catatanBankMitra}</p>
      </div>
    </div>
  );
}
