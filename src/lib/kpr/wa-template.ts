import {
  formatPersen,
  formatRupiah,
  PersonaCode,
} from "./config";
import { KprCalculationResult } from "./calculator";

export function buildWhatsAppMessage(
  result: KprCalculationResult,
  _persona: PersonaCode,
  fullName?: string
): string {
  const sapaan = fullName?.trim() ? `Halo, aku ${fullName.trim()}.` : "Halo,";

  if (result.resultCategory === "layak") {
    return `${sapaan} Aku habis simulasi KPR di Martha. Rumah ${formatRupiah(result.hargaRumah)}, DP ${formatPersen(result.dpPercent)}, tenor ${result.tenorYears} tahun, cicilan sekitar ${formatRupiah(result.cicilanBulanan)}/bulan (DSR ${formatPersen(result.dsrPercent)}). Aku mau konsultasi soal Bumi Amartha tipe 50 dan jadwal survei.`;
  }

  if (result.resultCategory === "mepet") {
    return `${sapaan} Aku habis simulasi KPR di Martha, hasilnya mepet (DSR ${formatPersen(result.dsrPercent)}). Aku mau konsultasi strategi dan tanya soal Bumi Amartha tipe 50.`;
  }

  return `${sapaan} Aku habis simulasi KPR di Martha. Aku mau konsultasi jalur persiapan rumah dan tanya info yang cocok untuk kondisiku.`;
}

export function buildWhatsAppUrl(
  result: KprCalculationResult,
  persona: PersonaCode,
  fullName?: string,
  adminWaNumber?: string
): string {
  const rawAdmin =
    adminWaNumber ||
    process.env.NEXT_PUBLIC_ADMIN_WA ||
    "6281234567890";
  const cleanAdmin = rawAdmin.replace(/[^\d]/g, "");
  const text = buildWhatsAppMessage(result, persona, fullName);
  return `https://wa.me/${cleanAdmin}?text=${encodeURIComponent(text)}`;
}
