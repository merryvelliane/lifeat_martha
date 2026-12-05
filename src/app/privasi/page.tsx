import type { Metadata } from "next";
import { kprConfig } from "@/lib/kpr/config";

export const metadata: Metadata = {
  title: "Kebijakan Privasi (UU PDP)",
  description:
    "Bagaimana kami mengenkripsi nomor WhatsApp, memisahkan data riset anonim, dan menjaga hak privasimu sesuai UU PDP.",
};

export default function PrivasiPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      <header className="space-y-2">
        <span className="text-xs font-bold text-emerald-700 uppercase">
          Versi Kebijakan: {kprConfig.policyVersion}
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900">
          Kebijakan Privasi (Selaras UU PDP)
        </h1>
      </header>

      <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-5 text-sm text-slate-700 leading-relaxed">
        <section className="space-y-1.5">
          <h2 className="font-bold text-base text-slate-900">1. Data yang Kami Kumpulkan</h2>
          <p>
            Saat kamu menjalankan simulasi, kami memproses angka input keuangan dan nomor
            WhatsApp (serta nama panggilan opsional) hanya setelah kamu memberikan{" "}
            <strong>persetujuan eksplisit</strong> (checkbox tidak dicentang secara default).
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-bold text-base text-slate-900">
            2. Enkripsi &amp; Pemisahan Data Riset Anonim
          </h2>
          <p>
            Nomor WhatsApp dan kontak newsletter dienkripsi menggunakan standar{" "}
            <strong>AES-256-GCM</strong> di database dengan akses terbatas server-side.
            Untuk keperluan riset pasar (distribusi kelayakan KPR), kami menyimpan data{" "}
            <strong>secara anonim dan terpisah total</strong> tanpa identitas pribadi maupun
            angka gaji eksak (hanya rentang/bracket).
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-bold text-base text-slate-900">
            3. Tanpa Pengiriman Pesan WhatsApp Otomatis
          </h2>
          <p>
            Kami tidak mengirim pesan WhatsApp otomatis dari sistem. Interaksi WhatsApp
            hanya dimulai jika kamu menekan tombol <code>wa.me</code> dan mengirim draf
            pesan secara manual.
          </p>
        </section>

        <section className="space-y-1.5">
          <h2 className="font-bold text-base text-slate-900">
            4. Hak Berhenti Berlangganan &amp; Penghapusan Data
          </h2>
          <p>
            Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi
            (UU PDP), kamu berhak mencabut persetujuan kapan saja melalui tautan{" "}
            <em>unsubscribe</em> pada pengingat/newsletter atau menghubungi admin kami untuk
            penghapusan data.
          </p>
        </section>
      </div>
    </div>
  );
}
