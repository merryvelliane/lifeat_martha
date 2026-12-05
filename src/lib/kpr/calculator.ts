import {
  EmploymentStatus,
  kprConfig,
  KprConfig,
  ResultCategory,
  TenorYears,
} from "./config";

export interface KprCalculationInput {
  targetHousePrice?: number;
  userSalary: number;
  coApplicantSalary: number;
  existingMonthlyDebt: number;
  dpAmount: number;
  tenorYears: TenorYears;
  annualInterestRatePercent: number;
  employmentStatus: EmploymentStatus;
}

export interface EmploymentNote {
  level: "info" | "caution";
  title: string;
  message: string;
}

export interface KprCalculationResult {
  hargaRumah: number;
  dpAmount: number;
  dpPercent: number;
  plafon: number;
  tenorYears: TenorYears;
  annualInterestRatePercent: number;
  floatingInterestRatePercent: number;
  penghasilanTotal: number;
  existingMonthlyDebt: number;
  cicilanBulanan: number;
  cicilanFloatingEstimasi: number;
  dsrPercent: number;
  dsrFloatingPercent: number;
  resultCategory: ResultCategory;
  gajiMinimal: number;
  gapPenghasilan: number;
  biayaAwalMin: number;
  biayaAwalMax: number;
  totalDanaAwalMin: number;
  totalDanaAwalMax: number;
  employmentNote: EmploymentNote;
  configVersion: string;
  tanggalUpdateBunga: string;
}

export type IncomeBracket =
  | "under_5m"
  | "5_7m"
  | "7_10m"
  | "10_15m"
  | "above_15m";

export type DpPercentBracket = "under_10" | "10_19" | "20_29" | "30_plus";

export type DsrBracket = "lte_30" | "31_35" | "36_45" | "above_45";

export function calculateAnnuity(
  plafon: number,
  annualRatePercent: number,
  tenorYears: number
): number {
  if (plafon <= 0) return 0;
  const n = tenorYears * 12;
  const i = annualRatePercent / 100 / 12;
  if (i <= 0) return Math.round(plafon / n);
  const cicilan = (plafon * i) / (1 - Math.pow(1 + i, -n));
  return Math.round(cicilan);
}

export function getEmploymentNote(status: EmploymentStatus): EmploymentNote {
  switch (status) {
    case "karyawan_tetap":
      return {
        level: "info",
        title: "Catatan Status Kerja: Karyawan Tetap",
        message:
          "Profil paling standar untuk underwriting bank. Umumnya bank meminta masa kerja minimal 1–2 tahun, slip gaji 3 bulan terakhir, dan riwayat SLIK OJK bersih.",
      };
    case "kontrak":
      return {
        level: "caution",
        title: "Catatan Status Kerja: Karyawan Kontrak",
        message:
          "Angka DSR dihitung murni dari penghasilanmu, tetapi sebagian bank meminta riwayat kontrak minimal 2 tahun berturut-turut atau DP lebih tinggi (20%–30%) untuk mitigasi risiko.",
      };
    case "freelance":
      return {
        level: "caution",
        title: "Catatan Status Kerja: Freelance / Pekerja Lepas",
        message:
          "Bank umumnya menilai penghasilan freelance secara lebih konservatif. Siapkan mutasi rekening koran 6–12 bulan yang stabil, SPT Tahunan, dan pertimbangkan DP lebih besar.",
      };
    case "wirausaha":
      return {
        level: "caution",
        title: "Catatan Status Kerja: Wirausaha",
        message:
          "Bank biasanya mensyaratkan usaha berjalan minimal 2 tahun, legalitas usaha (NIB/SKU), catatan arus kas, dan mutasi rekening bisnis minimal 6 bulan terakhir.",
      };
  }
}

export function calculateKpr(
  input: KprCalculationInput,
  config: KprConfig = kprConfig
): KprCalculationResult {
  const hargaRumah =
    input.targetHousePrice && input.targetHousePrice > 0
      ? Math.round(input.targetHousePrice)
      : config.property.hargaRumah;
  const clampedDp = Math.max(0, Math.min(input.dpAmount, hargaRumah));
  const dpPercent = Number(((clampedDp / hargaRumah) * 100).toFixed(1));
  const plafon = Math.max(0, hargaRumah - clampedDp);

  const cicilanBulanan = calculateAnnuity(
    plafon,
    input.annualInterestRatePercent,
    input.tenorYears
  );

  const floatingRate = config.kpr.bungaFloatingEstimasiPersen;
  const cicilanFloatingEstimasi = calculateAnnuity(
    plafon,
    floatingRate,
    input.tenorYears
  );

  const penghasilanTotal = Math.max(
    1,
    Math.round(input.userSalary + input.coApplicantSalary)
  );
  const existingDebt = Math.max(0, Math.round(input.existingMonthlyDebt));

  const dsrPercent = Number(
    (((cicilanBulanan + existingDebt) / penghasilanTotal) * 100).toFixed(2)
  );
  const dsrFloatingPercent = Number(
    (((cicilanFloatingEstimasi + existingDebt) / penghasilanTotal) * 100).toFixed(2)
  );

  let resultCategory: ResultCategory = "belum_layak";
  if (dsrPercent <= config.kpr.dsrLayakPersen) {
    resultCategory = "layak";
  } else if (dsrPercent <= config.kpr.dsrMepetPersen) {
    resultCategory = "mepet";
  }

  const gajiMinimal = Math.ceil(
    (cicilanBulanan + existingDebt) / (config.kpr.dsrLayakPersen / 100)
  );
  const gapPenghasilan = Math.max(0, gajiMinimal - penghasilanTotal);

  const biayaAwalMin = Math.round(hargaRumah * (config.biayaAwal.persenMin / 100));
  const biayaAwalMax = Math.round(hargaRumah * (config.biayaAwal.persenMax / 100));

  return {
    hargaRumah,
    dpAmount: Math.round(clampedDp),
    dpPercent,
    plafon: Math.round(plafon),
    tenorYears: input.tenorYears,
    annualInterestRatePercent: input.annualInterestRatePercent,
    floatingInterestRatePercent: floatingRate,
    penghasilanTotal,
    existingMonthlyDebt: existingDebt,
    cicilanBulanan,
    cicilanFloatingEstimasi,
    dsrPercent,
    dsrFloatingPercent,
    resultCategory,
    gajiMinimal,
    gapPenghasilan,
    biayaAwalMin,
    biayaAwalMax,
    totalDanaAwalMin: Math.round(clampedDp) + biayaAwalMin,
    totalDanaAwalMax: Math.round(clampedDp) + biayaAwalMax,
    employmentNote: getEmploymentNote(input.employmentStatus),
    configVersion: config.configVersion,
    tanggalUpdateBunga: config.kpr.tanggalUpdateBunga,
  };
}

export function toIncomeBracket(totalIncome: number): IncomeBracket {
  if (totalIncome < 5_000_000) return "under_5m";
  if (totalIncome < 7_000_000) return "5_7m";
  if (totalIncome < 10_000_000) return "7_10m";
  if (totalIncome < 15_000_000) return "10_15m";
  return "above_15m";
}

export function toDpPercentBracket(dpPercent: number): DpPercentBracket {
  if (dpPercent < 10) return "under_10";
  if (dpPercent < 20) return "10_19";
  if (dpPercent < 30) return "20_29";
  return "30_plus";
}

export function toDsrBracket(dsrPercent: number): DsrBracket {
  if (dsrPercent <= 30) return "lte_30";
  if (dsrPercent <= 35) return "31_35";
  if (dsrPercent <= 45) return "36_45";
  return "above_45";
}
