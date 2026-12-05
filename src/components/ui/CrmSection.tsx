"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, CheckCircle2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function CrmSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [waNumber, setWaNumber] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [unsubUrl, setUnsubUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!consentGiven) {
      setError("Centang persetujuannya dulu ya sebelum mengirim.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          waNumber,
          personaCode: "default",
          resultCategory: "belum_layak",
          consentGiven,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan kontak.");
      } else {
        setSuccessMsg(data.message);
        setUnsubUrl(data.unsubscribeUrl);
        trackEvent("newsletter_subscribed", {
          channel: "crm_universal",
        });
      }
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-4 w-full mt-12">
      <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="max-w-2xl space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Mau dapat pengingat &amp; info persiapan rumah dari Martha?
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Tinggalkan kontakmu supaya tim kami bisa kirim tips menabung DP, info terbaru seputar KPR, dan update rumah tanpa spam.
          </p>
        </div>

        {successMsg ? (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-1.5">
            <p className="text-sm font-bold text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{successMsg}</span>
            </p>
            {unsubUrl && (
              <p className="text-xs text-slate-600">
                Kamu bisa berhenti berlangganan kapan saja lewat tautan{" "}
                <a href={unsubUrl} className="underline font-semibold text-pink-600">
                  berhenti berlangganan
                </a>
                .
              </p>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-1">
              <label htmlFor="crm-nama" className="block text-xs font-semibold text-slate-800">
                Nama
              </label>
              <input
                id="crm-nama"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nama kamu"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-pink-600 focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="crm-email" className="block text-xs font-semibold text-slate-800">
                Email
              </label>
              <input
                id="crm-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm outline-none focus:border-pink-600 focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="crm-wa" className="block text-xs font-semibold text-slate-800">
                Nomor WhatsApp
              </label>
              <input
                id="crm-wa"
                type="tel"
                inputMode="tel"
                required
                value={waNumber}
                onChange={(e) => setWaNumber(e.target.value)}
                placeholder="081234567890"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm tabular-nums outline-none focus:border-pink-600 focus:bg-white"
              />
            </div>

            <div className="sm:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <label htmlFor="crm-consent" className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed cursor-pointer">
                <input
                  id="crm-consent"
                  type="checkbox"
                  checked={consentGiven}
                  onChange={(e) => setConsentGiven(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-slate-400 accent-pink-600"
                />
                <span>
                  Aku setuju menerima tips &amp; info persiapan KPR lewat email atau WhatsApp sesuai{" "}
                  <Link href="/privasi" className="underline font-semibold text-pink-600">
                    Kebijakan Privasi
                  </Link>
                  . Bisa berhenti kapan saja.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="shrink-0 min-h-[44px] inline-flex items-center justify-center gap-2 bg-pink-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-pink-700 disabled:opacity-60 transition-colors"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                Kirim &amp; Daftar
              </button>
            </div>

            {error && (
              <p className="sm:col-span-3 text-xs text-rose-600 font-semibold">{error}</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
