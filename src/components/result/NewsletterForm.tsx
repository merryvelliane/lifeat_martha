"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, CheckCircle2, Loader2 } from "lucide-react";
import { PersonaCode, ResultCategory } from "@/lib/kpr/config";
import { trackEvent } from "@/lib/analytics";

interface NewsletterFormProps {
  personaCode: PersonaCode;
  resultCategory: ResultCategory;
}

export function NewsletterForm({
  personaCode,
  resultCategory,
}: NewsletterFormProps) {
  const [channel, setChannel] = useState<"email" | "whatsapp">("email");
  const [contact, setContact] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [unsubUrl, setUnsubUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!consentGiven) {
      setError("Centang persetujuan dulu ya sebelum mendaftar pengingat.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact,
          contactChannel: channel,
          personaCode,
          resultCategory,
          consentGiven,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mendaftar pengingat.");
      } else {
        setSuccessMsg(data.message);
        setUnsubUrl(data.unsubscribeUrl);
        trackEvent("newsletter_subscribed", {
          channel,
          persona: personaCode,
          hasil: resultCategory,
        });
      }
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  if (successMsg) {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 space-y-2">
        <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
          <CheckCircle2 className="w-5 h-5" /> {successMsg}
        </div>
        {unsubUrl && (
          <p className="text-xs text-slate-600">
            Ingin uji/simpan tautan berhenti berlangganan?{" "}
            <a href={unsubUrl} className="underline text-emerald-700 font-medium">
              Berhenti berlangganan di sini
            </a>
            .
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4"
    >
      <div className="flex items-center gap-2 text-slate-900 font-bold">
        <Bell className="w-5 h-5 text-emerald-600" />
        <h3>Daftar Pengingat &amp; Jalur Persiapan</h3>
      </div>
      <p className="text-sm text-slate-600">
        Dapatkan update tips menabung DP, info kuota FLPP resmi, dan pengingat cek ulang
        6 bulan lagi. Gratis, tanpa spam.
      </p>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setChannel("email")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border ${
            channel === "email"
              ? "bg-slate-900 text-white border-slate-900"
              : "bg-white text-slate-600 border-slate-300"
          }`}
        >
          Lewat Email
        </button>
        <button
          type="button"
          onClick={() => setChannel("whatsapp")}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border ${
            channel === "whatsapp"
              ? "bg-slate-900 text-white border-slate-900"
              : "bg-white text-slate-600 border-slate-300"
          }`}
        >
          Lewat WhatsApp
        </button>
      </div>

      <input
        type={channel === "email" ? "email" : "tel"}
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        required
        placeholder={
          channel === "email" ? "nama@email.com" : "081234567890"
        }
        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
      />

      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          checked={consentGiven}
          onChange={(e) => setConsentGiven(e.target.checked)}
          className="mt-0.5 rounded border-slate-400 text-emerald-600"
        />
        <span>
          Saya setuju menerima materi edukasi &amp; pengingat jalur persiapan sesuai{" "}
          <Link href="/privasi" className="underline text-emerald-700 font-medium">
            Kebijakan Privasi
          </Link>
          , dan saya bisa berhenti berlangganan kapan saja.
        </span>
      </label>

      {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 disabled:opacity-60"
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        Daftar Jalur Persiapan
      </button>
    </form>
  );
}
