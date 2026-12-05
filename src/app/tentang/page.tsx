import type { Metadata } from "next";
import { kprConfig } from "@/lib/kpr/config";

export const metadata: Metadata = {
  title: "Tentang Martha",
  description: "Siapa Martha, prinsip kejujuran finansial, dan batasan estimasi platform simulasi KPR Gen Z.",
};

export default function TentangPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Tentang Martha</h1>
      <p className="text-slate-700 leading-relaxed">
        <strong>{kprConfig.brand.name}</strong> adalah teman hitung-hitungan KPR untuk Gen Z. Kami bukan sales properti dan bukan chatbot AI, melainkan alat bantu berhitung yang jujur agar kamu tahu kondisi keuanganmu sebelum mengambil komitmen cicilan jangka panjang.
      </p>

      <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3 text-sm text-slate-700">
        <h2 className="font-bold text-base text-slate-900">Batasan Platform</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            Seluruh angka cicilan, DSR, biaya awal, dan estimasi bunga floating bersifat indikatif berdasarkan file konfigurasi ({kprConfig.configVersion}, update {kprConfig.kpr.tanggalUpdateBunga}).
          </li>
          <li>
            Platform ini bukan lembaga perbankan, bukan konsultan keuangan berlisensi, dan tidak menjamin persetujuan KPR.
          </li>
          <li>
            Halaman hasil <strong>Belum Layak</strong> secara sengaja tidak menampilkan promosi penjualan rumah.
          </li>
        </ul>
      </div>
    </div>
  );
}
