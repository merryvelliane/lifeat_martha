import Link from "next/link";
import { kprConfig } from "@/lib/kpr/config";

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-10">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6 text-xs text-slate-600 leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/martha-avatar.jpg"
              alt="Martha"
              width={28}
              height={28}
              className="w-7 h-7 rounded-full object-cover border border-slate-200"
            />
            <strong className="text-sm text-slate-900">Martha</strong>
            <span className="text-slate-500">Beli rumah bersama Martha</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-medium">
            <Link href="/edukasi" className="hover:text-pink-600">
              Artikel Pilihan
            </Link>
            <Link href="/rumah-madyopuro" className="hover:text-pink-600">
              Bumi Amartha tipe 50
            </Link>
            <Link href="/flpp-vs-komersial" className="hover:text-pink-600">
              FLPP vs Komersial
            </Link>
            <Link href="/tentang" className="hover:text-pink-600">
              Tentang
            </Link>
            <Link href="/privasi" className="hover:text-pink-600">
              Kebijakan Privasi (UU PDP)
            </Link>
          </div>
        </div>

        <p className="pt-4 border-t border-slate-200 text-slate-500">
          <strong className="text-slate-700">Disclaimer:</strong> Ini perkiraan untuk membantu kamu berhitung, bukan persetujuan bank dan bukan nasihat keuangan. Bunga diperbarui per{" "}
          <strong>{kprConfig.kpr.tanggalUpdateBunga}</strong> ({kprConfig.kpr.catatanBankMitra}), dan angka asli dari bank bisa berbeda.
        </p>
      </div>
    </footer>
  );
}
