import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { kprConfig } from "@/lib/kpr/config";
import {
  encryptPii,
  generateSecureToken,
  hashIdentifier,
  normalizeIndonesianWa,
} from "@/lib/security/crypto";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { getLocalMockDb, getSupabaseAdmin } from "@/lib/supabase/server";

const crmNewsletterSchema = z.object({
  fullName: z.string().trim().min(1, "Nama wajib diisi.").max(100),
  email: z.string().trim().email("Format email tidak valid."),
  waNumber: z.string().trim().min(9, "Nomor WhatsApp wajib diisi."),
  personaCode: z
    .enum(["single_berjuang", "duo_dual_income", "dibantu_ortu", "default"])
    .default("default"),
  resultCategory: z
    .enum(["layak", "mepet", "belum_layak"])
    .default("belum_layak"),
  consentGiven: z.boolean().refine((v) => v === true, {
    message: "Centang persetujuan untuk mendaftar pengingat.",
  }),
});

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "127.0.0.1";
    const ipHash = hashIdentifier(ip);
    const rate = checkRateLimit(`news:${ipHash}`, 8, 60_000);

    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak percobaan. Coba lagi sebentar ya." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = crmNewsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Data belum lengkap atau format belum sesuai.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const normalizedWa = normalizeIndonesianWa(data.waNumber);
    if (!normalizedWa) {
      return NextResponse.json(
        { error: "Format nomor WhatsApp Indonesia tidak valid (contoh: 0812xxxx)." },
        { status: 400 }
      );
    }

    const contactPayload = JSON.stringify({
      fullName: data.fullName,
      email: data.email.toLowerCase(),
      waNumber: normalizedWa,
    });

    const contactEncrypted = encryptPii(contactPayload);
    const contactHash = hashIdentifier(data.email.toLowerCase());
    const unsubscribeToken = generateSecureToken();
    const userAgent = req.headers.get("user-agent") || "unknown";
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const unsubscribeUrl = `${siteUrl}/api/unsubscribe?token=${unsubscribeToken}`;

    const supabase = getSupabaseAdmin();

    if (supabase) {
      const { data: sub, error: subErr } = await supabase
        .from("newsletter_subscribers")
        .upsert(
          {
            contact_encrypted: contactEncrypted,
            contact_hash: contactHash,
            contact_channel: "email",
            persona_code: data.personaCode,
            result_category: data.resultCategory,
            status: "active",
            unsubscribe_token: unsubscribeToken,
            unsubscribed_at: null,
          },
          { onConflict: "contact_hash" }
        )
        .select("id")
        .single();

      if (subErr) {
        console.error("[Supabase newsletter error]", subErr.message);
        return NextResponse.json(
          { error: "Gagal menyimpan kontak. Silakan coba lagi." },
          { status: 500 }
        );
      }

      await supabase.from("consent_logs").insert({
        subject_type: "newsletter",
        subscriber_id: sub.id,
        consent_purpose: "newsletter_reminder",
        policy_version: kprConfig.policyVersion,
        consent_given: true,
        ip_hash: ipHash,
        user_agent: userAgent,
      });
    } else {
      const mockDb = getLocalMockDb();
      const subId = crypto.randomUUID();
      mockDb.newsletter_subscribers.push({
        id: subId,
        contact_encrypted: contactEncrypted,
        contact_hash: contactHash,
        contact_channel: "email",
        persona_code: data.personaCode,
        result_category: data.resultCategory,
        status: "active",
        unsubscribe_token: unsubscribeToken,
        created_at: new Date().toISOString(),
        unsubscribed_at: null,
      });
      mockDb.consent_logs.push({
        id: crypto.randomUUID(),
        subject_type: "newsletter",
        subscriber_id: subId,
        consent_purpose: "newsletter_reminder",
        policy_version: kprConfig.policyVersion,
        consent_given: true,
        ip_hash: ipHash,
        user_agent: userAgent,
        consented_at: new Date().toISOString(),
      });
    }

    return NextResponse.json(
      {
        message:
          "Terima kasih! Nama, email, dan WhatsApp-mu sudah tercatat untuk pengingat dan info persiapan dari Martha.",
        unsubscribeUrl,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/newsletter error]", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan server." },
      { status: 500 }
    );
  }
}
