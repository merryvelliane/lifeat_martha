"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Loader2, ShieldAlert } from "lucide-react";
import {
  EmploymentStatus,
  formatRupiah,
  kprConfig,
  PersonaCode,
  TenorYears,
} from "@/lib/kpr/config";
import { RupiahInput } from "@/components/ui/RupiahInput";
import { JargonTooltip } from "@/components/ui/JargonTooltip";
import { trackEvent } from "@/lib/analytics";

const EMPLOYMENT_OPTIONS: { value: EmploymentStatus; label: string; desc: string }[] = [
  { value: "karyawan_tetap", label: "Karyawan tetap", desc: "PKWTT / PNS / BUMN" },
  { value: "kontrak", label: "Kontrak", desc: "PKWT / Outsourcing" },
  { value: "freelance", label: "Freelance", desc: "Proyekan / Kreator" },
  { value: "wirausaha", label: "Wirausaha", desc: "Pemilik usaha sendiri" },
];

export function SimulasiWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawPersona = (searchParams.get("persona") || "default") as PersonaCode;
  const personaCode: PersonaCode = [
    "single_berjuang",
    "duo_dual_income",
    "dibantu_ortu",
  ].includes(rawPersona)
    ? rawPersona
    : "default";

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1
  const [targetHousePrice, setTargetHousePrice] = useState<number>(
    kprConfig.property.hargaRumah
  );
  const [userSalary, setUserSalary] = useState<number>(
    personaCode === "single_berjuang"
      ? 6_000_000
      : personaCode === "duo_dual_income"
        ? 6_500_000
        : 0
  );
  const [showCoApplicant, setShowCoApplicant] = useState<boolean>(
    personaCode === "duo_dual_income" || personaCode === "dibantu_ortu"
  );
  const [coApplicantSalary, setCoApplicantSalary] = useState<number>(
    personaCode === "duo_dual_income" ? 5_500_000 : 0
  );
  const [employmentStatus, setEmploymentStatus] =
    useState<EmploymentStatus>("karyawan_tetap");

  // Step 2
  const [existingMonthlyDebt, setExistingMonthlyDebt] = useState<number>(0);

  // Step 3
  const defaultDpPercent =
    personaCode === "dibantu_ortu" ? 30 : kprConfig.kpr.dpDefaultPersen;
  const [dpPercent, setDpPercent] = useState<number>(defaultDpPercent);
  const [dpAmount, setDpAmount] = useState<number>(
    Math.round((kprConfig.property.hargaRumah * defaultDpPercent) / 100)
  );
  const [tenorYears, setTenorYears] = useState<TenorYears>(
    kprConfig.kpr.tenorDefault
  );
  const [annualInterestRatePercent, setAnnualInterestRatePercent] =
    useState<number>(kprConfig.kpr.bungaDefaultPersen);
  const [fullName, setFullName] = useState<string>("");
  const [waNumber, setWaNumber] = useState<string>("");
  const [consentGiven, setConsentGiven] = useState<boolean>(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    trackEvent("sim_started", { persona: personaCode });
  }, [personaCode]);

  const effectivePrice =
    targetHousePrice > 0 ? targetHousePrice : kprConfig.property.hargaRumah;

  const handlePriceChange = (nextPrice: number) => {
    setTargetHousePrice(nextPrice);
    const base = nextPrice > 0 ? nextPrice : kprConfig.property.hargaRumah;
    setDpAmount(Math.round((base * dpPercent) / 100));
  };

  const handleDpPercentChange = (pct: number) => {
    setDpPercent(pct);
    setDpAmount(Math.round((effectivePrice * pct) / 100));
  };

  const handleDpAmountChange = (amt: number) => {
    const clamped = Math.min(amt, effectivePrice);
    setDpAmount(clamped);
    setDpPercent(Number(((clamped / effectivePrice) * 100).toFixed(1)));
  };

  const validateStep1 = (): boolean => {
    const errs: Record<string, string> = {};
    let normalizedPrice = targetHousePrice;
    if (!normalizedPrice) {
      normalizedPrice = kprConfig.property.hargaRumah;
      setTargetHousePrice(normalizedPrice);
      setDpAmount(Math.round((normalizedPrice * dpPercent) / 100));
    } else if (
      normalizedPrice < kprConfig.validasi.hargaMin ||
      normalizedPrice > kprConfig.validasi.hargaMax
    ) {
      errs.targetHousePrice = `Harga rumahnya di luar rentang yang bisa kita hitung (${formatRupiah(kprConfig.validasi.hargaMin)} sampai ${formatRupiah(kprConfig.validasi.hargaMax)}). Coba cek lagi?`;
    }

    if (!userSalary) {
      errs.userSalary = "Gajinya diisi dulu ya, biar bisa kita hitung.";
    } else if (
      userSalary < kprConfig.validasi.gajiMin ||
      userSalary > kprConfig.validasi.gajiMax
    ) {
      errs.userSalary = `Angka gaji harus di antara ${formatRupiah(kprConfig.validasi.gajiMin)} dan ${formatRupiah(kprConfig.validasi.gajiMax)}. Coba cek lagi?`;
    }
    if (showCoApplicant && coApplicantSalary > kprConfig.validasi.gajiMax) {
      errs.coApplicantSalary = `Penghasilan pendamping maksimal ${formatRupiah(kprConfig.validasi.gajiMax)}.`;
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = (): boolean => {
    const errs: Record<string, string> = {};
    if (
      existingMonthlyDebt < 0 ||
      existingMonthlyDebt > kprConfig.validasi.cicilanMax
    ) {
      errs.existingMonthlyDebt =
        "Angkanya nggak bisa minus. Isi 0 kalau memang nggak ada cicilan.";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) {
      errs.fullName = "Tulis nama panggilanmu dulu ya.";
    }
    const digits = waNumber.replace(/[^\d]/g, "");
    const validWa =
      (digits.startsWith("08") && digits.length >= 10 && digits.length <= 14) ||
      (digits.startsWith("628") && digits.length >= 11 && digits.length <= 15);
    if (!validWa) {
      errs.waNumber =
        "Nomornya belum pas. Pakai format Indonesia ya, misalnya 0812... atau 62812...";
    }
    if (!consentGiven) {
      errs.consentGiven =
        "Centang persetujuannya dulu ya, biar kita bisa lanjut.";
    }
    if (
      annualInterestRatePercent < kprConfig.validasi.bungaMin ||
      annualInterestRatePercent > kprConfig.validasi.bungaMax
    ) {
      errs.interest = `Suku bunga harus antara ${kprConfig.validasi.bungaMin}% sampai ${kprConfig.validasi.bungaMax}%.`;
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    setErrorMsg(null);
    if (step === 1 && validateStep1()) {
      trackEvent("sim_step_completed", { step: 1, persona: personaCode });
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      trackEvent("sim_step_completed", { step: 2, persona: personaCode });
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!validateStep3()) return;

    setSubmitting(true);
    try {
      const payload = {
        personaCode,
        targetHousePrice: effectivePrice,
        fullName: fullName.trim(),
        userSalary,
        coApplicantSalary: showCoApplicant ? coApplicantSalary : 0,
        employmentStatus,
        existingMonthlyDebt,
        dpAmount,
        tenorYears,
        annualInterestRatePercent,
        waNumber,
        consentGiven,
        turnstileToken: "local-dev-token",
        isResimulation: false,
      };

      const res = await fetch("/api/simulations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          data.error || "Ada gangguan di sisi kami, jadi hasilmu belum tersimpan. Coba lagi sebentar ya."
        );
        setSubmitting(false);
        return;
      }

      trackEvent("sim_step_completed", { step: 3, persona: personaCode });
      trackEvent("sim_completed", {
        persona: personaCode,
        hasil: data.result.resultCategory,
      });

      sessionStorage.setItem(
        "kpr_last_simulation",
        JSON.stringify({
          input: {
            personaCode,
            targetHousePrice: effectivePrice,
            fullName: fullName.trim(),
            userSalary,
            coApplicantSalary: showCoApplicant ? coApplicantSalary : 0,
            employmentStatus,
            existingMonthlyDebt,
            dpAmount,
            tenorYears,
            annualInterestRatePercent,
          },
          result: data.result,
          waUrl: data.waUrl,
          incomeBracket: data.incomeBracket,
          storageMode: data.storageMode,
        })
      );

      router.push("/hasil");
    } catch {
      setErrorMsg("Koneksi bermasalah. Coba klik sekali lagi ya.");
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2">
          <span>Langkah {step} dari 3</span>
          <span>
            {step === 1
              ? "Harga & Penghasilan"
              : step === 2
                ? "Cicilan Berjalan"
                : "Skema & Kontak"}
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-pink-600 transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6"
      >
        {step === 1 && (
          <div className="space-y-5">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Oke, kita mulai dari rumahnya dulu.
            </h1>

            <RupiahInput
              id="targetHousePrice"
              label="Harga rumah incaranmu"
              value={targetHousePrice}
              onChange={handlePriceChange}
              placeholder="497.000.000"
              helperText="Belum punya? Kita pakai contoh dulu: Bumi Amartha tipe 50, Rp 497.000.000. Tinggal ganti kalau mau."
              error={fieldErrors.targetHousePrice}
            />

            <RupiahInput
              id="userSalary"
              label="Gaji bersih per bulan"
              value={userSalary}
              onChange={setUserSalary}
              required
              placeholder="Contoh: 7.000.000"
              helperText="Yang masuk ke rekeningmu setelah potongan. Dipakai untuk menghitung cicilan yang masih nyaman."
              error={fieldErrors.userSalary}
            />

            <div className="pt-1">
              <label className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-700 cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={showCoApplicant}
                  onChange={(e) => {
                    setShowCoApplicant(e.target.checked);
                    if (!e.target.checked) setCoApplicantSalary(0);
                  }}
                  className="w-4 h-4 rounded border-slate-300 accent-pink-600"
                />
                <span>Hitung juga penghasilan pasangan atau orang tua</span>
              </label>
            </div>

            {showCoApplicant && (
              <RupiahInput
                id="coApplicantSalary"
                label="Penghasilan pasangan atau orang tua yang ikut dihitung (opsional)"
                value={coApplicantSalary}
                onChange={setCoApplicantSalary}
                placeholder="0"
                helperText="Kosongkan saja kalau kamu jalan sendiri."
                error={fieldErrors.coApplicantSalary}
              />
            )}

            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-800">
                Status pekerjaanmu
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {EMPLOYMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setEmploymentStatus(opt.value)}
                    className={`min-h-[44px] text-left p-3 rounded-xl border transition-colors ${
                      employmentStatus === opt.value
                        ? "border-pink-600 bg-pink-50/60 font-bold"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span className="block text-sm text-slate-900">
                      {opt.label}
                    </span>
                    <span className="block text-[11px] font-normal text-slate-500 mt-0.5">
                      {opt.desc}
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Ini nggak mengubah hasil hitungan. Tapi nanti kita kasih catatan soal dokumen yang biasanya diminta bank.
              </p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Sekarang soal cicilan yang lagi jalan.
            </h1>

            <RupiahInput
              id="existingMonthlyDebt"
              label="Total cicilan atau utang per bulan (opsional)"
              value={existingMonthlyDebt}
              onChange={setExistingMonthlyDebt}
              placeholder="0"
              helperText="Motor, paylater, kartu kredit, atau cicilan lain. Nggak ada yang dinilai, ini cuma biar hitungannya nggak meleset. Kalau nggak ada, isi 0 atau kosongkan."
              error={fieldErrors.existingMonthlyDebt}
            />
            <p className="text-xs text-slate-500">
              Catatan: cicilan aktif ini dilihat bank lewat <JargonTooltip term="SLIK" />.
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Hampir selesai. Atur skemanya dulu.
            </h1>

            <div className="space-y-3 rounded-xl bg-slate-50 border border-slate-200 p-4">
              <div className="flex items-center justify-between">
                <label htmlFor="dpSlider" className="text-sm font-semibold text-slate-800">
                  DP: <span className="text-pink-600">{dpPercent}%</span>
                </label>
                <span className="text-sm font-bold tabular-nums text-slate-900">
                  {formatRupiah(dpAmount)}
                </span>
              </div>
              <input
                id="dpSlider"
                type="range"
                min={kprConfig.kpr.dpMinPersen}
                max={kprConfig.kpr.dpMaxPersen}
                step={1}
                value={Math.round(dpPercent)}
                onChange={(e) => handleDpPercentChange(Number(e.target.value))}
                className="w-full accent-pink-600"
              />
              <p className="text-xs text-slate-500">
                Kita mulai dari 20% harga rumah. Geser kalau mau coba angka lain.
              </p>
              <RupiahInput
                id="dpAmount"
                label="Atau ketik nominal DP langsung"
                value={dpAmount}
                onChange={handleDpAmountChange}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="block text-sm font-semibold text-slate-800">
                  Lama cicilan
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {kprConfig.kpr.tenorOptions.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTenorYears(t)}
                      className={`min-h-[44px] rounded-xl text-sm font-bold border transition-colors ${
                        tenorYears === t
                          ? "bg-pink-600 text-white border-pink-600"
                          : "bg-white text-slate-700 border-slate-300 hover:border-pink-400"
                      }`}
                    >
                      {t} th
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="interest" className="block text-sm font-semibold text-slate-800">
                  Bunga per tahun (%)
                </label>
                <input
                  id="interest"
                  type="number"
                  step="0.1"
                  min={kprConfig.validasi.bungaMin}
                  max={kprConfig.validasi.bungaMax}
                  value={annualInterestRatePercent}
                  onChange={(e) => setAnnualInterestRatePercent(Number(e.target.value))}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 px-3.5 py-2 text-base font-medium tabular-nums outline-none focus:border-pink-600"
                />
                <p className="text-[11px] text-slate-500">
                  Perkiraan awal {kprConfig.kpr.bungaDefaultPersen}% (placeholder, bisa kamu ubah sesuai penawaran bank).
                </p>
                {fieldErrors.interest && (
                  <p className="text-xs text-rose-600">{fieldErrors.interest}</p>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-4">
              <p className="text-sm font-bold text-slate-900">
                Terakhir, kenalan singkat yuk.
              </p>

              <div className="space-y-1.5">
                <label htmlFor="fullName" className="block text-sm font-semibold text-slate-800">
                  Nama panggilan atau nama lengkap <span className="text-rose-600">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Contoh: Rina"
                  className={`w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-base outline-none ${
                    fieldErrors.fullName ? "border-rose-400" : "border-slate-300 focus:border-pink-600"
                  }`}
                />
                {fieldErrors.fullName && (
                  <p className="text-xs text-rose-600 font-medium">{fieldErrors.fullName}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="waNumber" className="block text-sm font-semibold text-slate-800">
                  Nomor WhatsApp <span className="text-rose-600">*</span>
                </label>
                <input
                  id="waNumber"
                  type="tel"
                  inputMode="tel"
                  value={waNumber}
                  onChange={(e) => setWaNumber(e.target.value)}
                  placeholder="081234567890"
                  className={`w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-base tabular-nums outline-none ${
                    fieldErrors.waNumber ? "border-rose-400" : "border-slate-300 focus:border-pink-600"
                  }`}
                />
                <p className="text-xs text-slate-500">
                  Nomor ini disimpan terenkripsi. Hasil tetap tampil lengkap di sini, nggak dikunci.
                </p>
                {fieldErrors.waNumber && (
                  <p className="text-xs text-rose-600 font-medium">
                    {fieldErrors.waNumber}
                  </p>
                )}
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1.5">
                <label htmlFor="chk-consent" className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed cursor-pointer">
                  <input
                    id="chk-consent"
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-slate-400 accent-pink-600"
                  />
                  <span>
                    Aku setuju nama dan nomor WhatsApp-ku disimpan terkait hasil simulasi ini sesuai{" "}
                    <Link href="/privasi" className="text-pink-600 underline font-semibold">
                      Kebijakan Privasi (UU PDP)
                    </Link>
                    , dan aku bisa minta dihapus kapan saja.
                  </span>
                </label>
                {fieldErrors.consentGiven && (
                  <p className="text-xs text-rose-600 font-medium pl-6">
                    {fieldErrors.consentGiven}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {submitting && (
          <p className="text-sm font-medium text-slate-600">
            Sebentar, lagi kita hitung.
          </p>
        )}

        {errorMsg && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setStep((s) => (s === 3 ? 2 : 1));
              }}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50"
            >
              Kembali
            </button>
          ) : (
            <Link
              href="/"
              className="min-h-[44px] inline-flex items-center px-4 py-2.5 rounded-xl text-slate-600 font-medium text-sm hover:text-slate-900"
            >
              Batal
            </Link>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[44px] bg-pink-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-pink-700 transition-colors"
            >
              Lanjut
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="min-h-[44px] inline-flex items-center gap-2 bg-pink-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-pink-700 disabled:opacity-60 transition-colors"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              Lihat Hasilku
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
