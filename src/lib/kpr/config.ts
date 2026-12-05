import rawConfig from "@config/kpr-config.json";

export type PersonaCode =
  | "single_berjuang"
  | "duo_dual_income"
  | "dibantu_ortu"
  | "default";

export type EmploymentStatus =
  | "karyawan_tetap"
  | "kontrak"
  | "freelance"
  | "wirausaha";

export type ResultCategory = "layak" | "mepet" | "belum_layak";

export type TenorYears = 10 | 15 | 20 | 25;

export interface KprConfig {
  configVersion: string;
  policyVersion: string;
  brand: {
    name: string;
    tagline: string;
    projectName: string;
    location: string;
  };
  property: {
    hargaRumah: number;
    spesifikasiPlaceholder: {
      luasTanah: string;
      luasBangunan: string;
      kamarTidur: number;
      kamarMandi: number;
      legalitas: string;
      listrik: string;
    };
  };
  kpr: {
    bungaDefaultPersen: number;
    bungaFloatingEstimasiPersen: number;
    dsrLayakPersen: number;
    dsrMepetPersen: number;
    dpDefaultPersen: number;
    dpMinPersen: number;
    dpMaxPersen: number;
    tenorOptions: TenorYears[];
    tenorDefault: TenorYears;
    tanggalUpdateBunga: string;
    catatanBankMitra: string;
  };
  biayaAwal: {
    persenMin: number;
    persenMax: number;
    komponen: string[];
    catatan: string;
  };
  validasi: {
    hargaMin: number;
    hargaMax: number;
    gajiMin: number;
    gajiMax: number;
    cicilanMax: number;
    bungaMin: number;
    bungaMax: number;
  };
}

export const kprConfig: KprConfig = rawConfig as KprConfig;

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatRupiahSingkat(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `Rp ${(amount / 1_000_000_000).toFixed(2).replace(".", ",")} M`;
  }
  if (amount >= 1_000_000) {
    return `Rp ${(amount / 1_000_000).toFixed(2).replace(".", ",")} jt`;
  }
  return formatRupiah(amount);
}

export function formatPersen(value: number): string {
  return `${value.toFixed(1).replace(".", ",")}%`;
}
