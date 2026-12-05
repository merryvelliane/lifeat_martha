import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft } from "lucide-react";
import { getAllEdukasiArticles, getEdukasiArticleBySlug } from "@/lib/mdx";
import { JargonTooltip } from "@/components/ui/JargonTooltip";
import { EduArticleTracker } from "@/components/edukasi/EduArticleTracker";

export function generateStaticParams() {
  return getAllEdukasiArticles().map((art) => ({ slug: art.slug }));
}

export default async function EdukasiDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getEdukasiArticleBySlug(slug);
  if (!article) notFound();

  return (
    <article className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      <EduArticleTracker slug={article.slug} />

      <Link
        href="/edukasi"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" /> Kembali ke Hub Edukasi
      </Link>

      <header className="space-y-3 border-b border-slate-200 pb-6">
        <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800">
          {article.persona}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
          {article.title}
        </h1>
        <p className="text-xs text-slate-500">Terakhir diperbarui: {article.updatedAt}</p>
      </header>

      <div className="prose-edukasi">
        <MDXRemote
          source={article.content}
          components={{ JargonTooltip }}
        />
      </div>

      <div className="rounded-2xl bg-slate-900 text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-bold">Mau cek angka riil sesuai gajimu?</p>
          <p className="text-xs text-slate-300 mt-1">
            Selesai dalam 2 menit, transparan, dan tanpa paksaan beli.
          </p>
        </div>
        <Link
          href="/simulasi"
          className="bg-pink-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-pink-700 shrink-0 min-h-[44px] inline-flex items-center"
        >
          Cek Kemampuanku
        </Link>
      </div>
    </article>
  );
}
