import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  calculateKpr,
  toDpPercentBracket,
  toDsrBracket,
  toIncomeBracket,
} from "@/lib/kpr/calculator";
import { kprConfig, PersonaCode, TenorYears } from "@/lib/kpr/config";
import { buildWhatsAppUrl } from "@/lib/kpr/wa-template";
import {
  encryptPii,
  hashIdentifier,
  normalizeIndonesianWa,
} from "@/lib/security/crypto";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { getLocalMockDb, getSupabaseAdmin } from "@/lib/supabase/server";

const simulationSchema = z.object({
  personaCode: z
    .enum(["single_berjuang", "duo_dual_income", "dibantu_ortu", "default"])
    .default("default"),
  targetHousePrice: z
    .number()
    .min(
      kprConfig.validasi.hargaMin,
      `Harga rumah minimal Rp ${kprConfig.validasi.hargaMin.toLocaleString("id-ID")}.`
    )
    .max(
      kprConfig.validasi.hargaMax,
      `Harga rumah maksimal Rp ${kprConfig.validasi.hargaMax.toLocaleString("id-ID")}.`
    )
    .optional()
    .default(kprConfig.property.hargaRumah),
  fullName: z.string().trim().min(1, "Nama wajib diisi.").max(100),
  userSalary: z
    .number()
    .min(
      kprConfig.validasi.gajiMin,
      `Gaji bersih minimal Rp ${kprConfig.validasi.gajiMin.toLocaleString("id-ID")}.`
    )
    .max(
      kprConfig.validasi.gajiMax,
      `Gaji bersih maksimal Rp ${kprConfig.validasi.gajiMax.toLocaleString("id-ID")}.`
    ),
  coApplicantSalary: z
    .number()
    .min(0, "Penghasilan pendamping tidak boleh negatif.")
    .max(kprConfig.validasi.gajiMax)
    .default(0),
  employmentStatus: z.enum([
    "karyawan_tetap",
    "kontrak",
    "freelance",
    "wirausaha",
  ]),
  existingMonthlyDebt: z
    .number()
    .min(0, "Cicilan berjalan tidak boleh negatif.")
    .max(kprConfig.validasi.cicilanMax)
    .default(0),
  dpAmount: z
    .number()
    .min(0, "DP tidak boleh negatif.")
    .max(kprConfig.validasi.hargaMax, "DP tidak boleh melebihi harga rumah."),
  tenorYears: z.union([
    z.literal(10),
    z.literal(15),
    z.literal(20),
    z.literal(25),
  ]),
  annualInterestRatePercent: z
    .number()
    .min(kprConfig.validasi.bungaMin)
    .max(kprConfig.validasi.bungaMax),
  waNumber: z.string().min(9, "Nomor WhatsApp wajib diisi."),
  consentGiven: z.boolean().refine((val) => val === true, {
    message:
      "Kamu wajib mencentang persetujuan penggunaan data sesuai Kebijakan Privasi.",
  }),
  turnstileToken: z.string().optional(),
  isResimulation: z.boolean().optional().default(false),
});

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "127.0.0.1";
}

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req);
    const ipHash = hashIdentifier(clientIp);
    const rate = checkRateLimit(`sim:${ipHash}`, 10, 60_000);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Terlalu banyak percobaan simulasi dalam 1 menit. Tunggu sebentar lalu coba lagi ya.",
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = simulationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Data simulasi belum lengkap atau belum sesuai.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const normalizedWa = normalizeIndonesianWa(data.waNumber);
    if (!normalizedWa) {
      return NextResponse.json(
        {
          error:
            "Format nomor WhatsApp tidak valid. Gunakan format Indonesia seperti 0812xxxx atau 62812xxxx.",
          fieldErrors: { waNumber: ["Format nomor WhatsApp Indonesia tidak valid."] },
        },
        { status: 400 }
      );
    }

    const turnstile = await verifyTurnstileToken(data.turnstileToken, clientIp);
    if (!turnstile.success) {
      return NextResponse.json(
        { error: turnstile.reason || "Verifikasi anti-bot gagal. Coba muat ulang halaman." },
        { status: 403 }
      );
    }

    const result = calculateKpr({
      targetHousePrice: data.targetHousePrice,
      userSalary: data.userSalary,
      coApplicantSalary: data.coApplicantSalary,
      existingMonthlyDebt: data.existingMonthlyDebt,
      dpAmount: data.dpAmount,
      tenorYears: data.tenorYears as TenorYears,
      annualInterestRatePercent: data.annualInterestRatePercent,
      employmentStatus: data.employmentStatus,
    });

    const waUrl = buildWhatsAppUrl(
      result,
      data.personaCode as PersonaCode,
      data.fullName
    );

    const waEncrypted = encryptPii(normalizedWa);
    const waHash = hashIdentifier(normalizedWa);
    const nameEncrypted = data.fullName ? encryptPii(data.fullName) : null;
    const userAgent = req.headers.get("user-agent") || "unknown";

    const leadRow = {
      wa_number_encrypted: waEncrypted,
      wa_number_hash: waHash,
      full_name_encrypted: nameEncrypted,
      persona_code: data.personaCode,
      employment_status: data.employmentStatus,
      result_category: result.resultCategory,
      dsr_percent: result.dsrPercent,
      dp_amount: result.dpAmount,
      tenor_years: result.tenorYears,
      interest_rate: result.annualInterestRatePercent,
      monthly_installment: result.cicilanBulanan,
      gap_amount: result.gapPenghasilan,
      wa_redirect_clicked: false,
      config_version: result.configVersion,
    };

    // Tabel riset anonim terisolasi total — TIDAK ADA FK ke leads, TIDAK ADA PII/gaji eksak
    const anonRow = {
      persona_code: data.personaCode,
      employment_status: data.employmentStatus,
      income_bracket: toIncomeBracket(result.penghasilanTotal),
      has_existing_debt: data.existingMonthlyDebt > 0,
      dp_percent_bracket: toDpPercentBracket(result.dpPercent),
      tenor_years: result.tenorYears,
      interest_rate_used: result.annualInterestRatePercent,
      dsr_bracket: toDsrBracket(result.dsrPercent),
      result_category: result.resultCategory,
      is_resimulation: data.isResimulation,
      config_version: result.configVersion,
    };

    const supabase = getSupabaseAdmin();
    let storageMode: "supabase" | "local_mock" = "local_mock";

    if (supabase) {
      storageMode = "supabase";
      const { data: insertedLead, error: leadErr } = await supabase
        .from("leads")
        .insert(leadRow)
        .select("id")
        .single();

      if (leadErr) {
        console.error("[Supabase leads insert error]", leadErr.message);
        return NextResponse.json(
          { error: "Gagal menyimpan hasil simulasi. Coba beberapa saat lagi." },
          { status: 500 }
        );
      }

      const { error: consentErr } = await supabase.from("consent_logs").insert({
        subject_type: "lead",
        lead_id: insertedLead.id,
        consent_purpose: "wa_consultation",
        policy_version: kprConfig.policyVersion,
        consent_given: true,
        ip_hash: ipHash,
        user_agent: userAgent,
      });

      if (consentErr) {
        console.error("[Supabase consent_logs insert error]", consentErr.message);
      }

      const { error: anonErr } = await supabase
        .from("anonymous_simulations")
        .insert(anonRow);

      if (anonErr) {
        console.error("[Supabase anonymous_simulations insert error]", anonErr.message);
      }
    } else {
      const mockDb = getLocalMockDb();
      const mockLeadId = crypto.randomUUID();
      mockDb.leads.push({ id: mockLeadId, ...leadRow, created_at: new Date().toISOString() });
      mockDb.consent_logs.push({
        id: crypto.randomUUID(),
        subject_type: "lead",
        lead_id: mockLeadId,
        consent_purpose: "wa_consultation",
        policy_version: kprConfig.policyVersion,
        consent_given: true,
        ip_hash: ipHash,
        user_agent: userAgent,
        consented_at: new Date().toISOString(),
      });
      mockDb.anonymous_simulations.push({
        id: crypto.randomUUID(),
        ...anonRow,
        created_at: new Date().toISOString(),
      });
    }

    return NextResponse.json(
      {
        result,
        waUrl,
        personaCode: data.personaCode,
        incomeBracket: anonRow.income_bracket,
        storageMode,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[POST /api/simulations error]", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
