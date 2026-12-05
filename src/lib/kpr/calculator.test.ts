import { describe, expect, it } from "vitest";
import { calculateKpr, toDpPercentBracket, toDsrBracket, toIncomeBracket } from "./calculator";
import { buildWhatsAppUrl } from "./wa-template";
import { decryptPii, encryptPii, normalizeIndonesianWa } from "../security/crypto";

describe("KPR Calculator — Acuan QA (DP 20%, Bunga 9%, Harga Rp 497 jt)", () => {
  const DP_20 = 497_000_000 * 0.2; // Rp 99.400.000 -> Plafon Rp 397.600.000

  it("Menghitung plafon Rp 397,6 jt & cicilan ~Rp 3,58 jt untuk tenor 20 tahun, gaji 12 jt -> Layak", () => {
    const res = calculateKpr({
      userSalary: 12_000_000,
      coApplicantSalary: 0,
      existingMonthlyDebt: 0,
      dpAmount: DP_20,
      tenorYears: 20,
      annualInterestRatePercent: 9,
      employmentStatus: "karyawan_tetap",
    });

    expect(res.plafon).toBe(397_600_000);
    expect(Math.abs(res.cicilanBulanan - 3_577_312)).toBeLessThan(100);
    expect(res.dsrPercent).toBeLessThanOrEqual(30);
    expect(res.resultCategory).toBe("layak");
    expect(res.cicilanFloatingEstimasi).toBeGreaterThan(res.cicilanBulanan);
  });

  it("Menghitung cicilan ~Rp 3,34 jt untuk tenor 25 tahun", () => {
    const res = calculateKpr({
      userSalary: 10_500_000,
      coApplicantSalary: 0,
      existingMonthlyDebt: 0,
      dpAmount: DP_20,
      tenorYears: 25,
      annualInterestRatePercent: 9,
      employmentStatus: "freelance",
    });

    expect(Math.abs(res.cicilanBulanan - 3_336_647)).toBeLessThan(100);
    expect(res.resultCategory).toBe("mepet");
    expect(res.employmentNote.level).toBe("caution");
  });

  it("Mengklasifikasikan gaji Rp 3 juta -> Belum Layak tanpa error negatif", () => {
    const res = calculateKpr({
      userSalary: 3_000_000,
      coApplicantSalary: 0,
      existingMonthlyDebt: 0,
      dpAmount: DP_20,
      tenorYears: 20,
      annualInterestRatePercent: 9,
      employmentStatus: "karyawan_tetap",
    });

    expect(res.resultCategory).toBe("belum_layak");
    expect(res.gapPenghasilan).toBeGreaterThan(0);
  });

  it("Mengklasifikasikan gaji gabungan Rp 8 juta (tenor 20 th) -> DSR ~45% -> Belum Layak", () => {
    const res = calculateKpr({
      userSalary: 4_500_000,
      coApplicantSalary: 3_500_000,
      existingMonthlyDebt: 0,
      dpAmount: DP_20,
      tenorYears: 20,
      annualInterestRatePercent: 9,
      employmentStatus: "kontrak",
    });

    expect(res.dsrPercent).toBeGreaterThan(44);
    expect(res.dsrPercent).toBeLessThan(46);
    expect(res.resultCategory).toBe("belum_layak");
  });

  it("Membentuk bracket anonim bebas nilai gaji eksak", () => {
    expect(toIncomeBracket(6_000_000)).toBe("5_7m");
    expect(toIncomeBracket(12_000_000)).toBe("10_15m");
    expect(toDpPercentBracket(20)).toBe("20_29");
    expect(toDsrBracket(29.8)).toBe("lte_30");
  });
});

describe("Security Crypto & WhatsApp Pre-filled Builder", () => {
  it("Enkripsi dan dekripsi AES-256-GCM nomor WhatsApp bekerja akurat", () => {
    const wa = "6281234567890";
    const encrypted = encryptPii(wa);
    expect(encrypted).not.toContain(wa);
    expect(decryptPii(encrypted)).toBe(wa);
  });

  it("Normalisasi format nomor WhatsApp Indonesia", () => {
    expect(normalizeIndonesianWa("0812-3456-7890")).toBe("6281234567890");
    expect(normalizeIndonesianWa("+62 812 3456 7890")).toBe("6281234567890");
    expect(normalizeIndonesianWa("12345")).toBeNull();
  });

  it("Menghasilkan URL wa.me pre-filled yang valid tanpa auto-send", () => {
    const res = calculateKpr({
      userSalary: 12_000_000,
      coApplicantSalary: 0,
      existingMonthlyDebt: 0,
      dpAmount: 99_400_000,
      tenorYears: 20,
      annualInterestRatePercent: 9,
      employmentStatus: "karyawan_tetap",
    });
    const url = buildWhatsAppUrl(res, "duo_dual_income", "Rina", "628111222333");
    expect(url.startsWith("https://wa.me/628111222333?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Bumi Amartha tipe 50");
  });

  it("Mendukung harga rumah kustom di luar Rp 497 juta", () => {
    const res = calculateKpr({
      targetHousePrice: 600_000_000,
      userSalary: 15_000_000,
      coApplicantSalary: 0,
      existingMonthlyDebt: 0,
      dpAmount: 120_000_000,
      tenorYears: 20,
      annualInterestRatePercent: 9,
      employmentStatus: "karyawan_tetap",
    });
    expect(res.hargaRumah).toBe(600_000_000);
    expect(res.plafon).toBe(480_000_000);
    expect(res.resultCategory).toBe("layak");
  });
});
