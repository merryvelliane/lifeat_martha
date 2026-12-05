import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { getAllEdukasiArticles } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Artikel Pilihan KPR Gen Z",
  description:
    "Panduan jujur soal DSR, SLIK OJK, biaya awal BPHTB, strategi dual-income, dan mengenal Bumi Amartha.",
};

export default function EdukasiHubPage() {
  const articles = getAllEdukasiArticles();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-600 uppercase">
          <BookOpen className="w-4 h-4" aria-hidden="true" /> Artikel Pilihan
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900">
          Belajar KPR Tanpa Bahasa Bank yang Ribet
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl">
          Semua artikel disusun sesuai kondisi keuangan Gen Z dan merujuk pada sumber resmi pemerintah dan perbankan (OJK, BI, BP Tapera).
        </p>
      </div>

      {/* Highlight FLPP vs Komersial — Tema Martha */}
      <Link
        href="/flpp-vs-komersial"
        className="block rounded-2xl bg-pink-600 text-white p-6 hover:bg-pink-700 transition-colors"
      >
        <span className="text-xs font-bold uppercase tracking-wide text-pink-100">
          Wajib Baca
        </span>
        <h2 className="text-xl font-extrabold mt-1">
          FLPP (KPR Subsidi) vs KPR Komersial: Mana Jalur yang Tepat Buatmu?
        </h2>
        <p className="text-sm text-pink-50 mt-2">
          Penjelasan jujur perbedaan syarat, suku bunga, dan kenapa Bumi Amartha Rp 497 juta berada di jalur KPR komersial.
        </p>
        <span className="inline-block text-sm font-bold mt-4 underline">
          Baca perbandingan lengkap
        </span>
      </Link>

      {/* Artikel MDX */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((art) => (
          <Link
            key={art.slug}
            href={`/edukasi/${art.slug}`}
            className="rounded-2xl bg-white border border-slate-200 p-5 hover:border-pink-600 transition-colors flex flex-col justify-between"
          >
            <div>
              <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 mb-3">
                {art.persona}
              </span>
              <h3 className="font-bold text-slate-900 text-base leading-snug">
                {art.title}
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {art.summary}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Update {art.updatedAt}</span>
              <span className="font-semibold text-pink-600">Baca artikel</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
