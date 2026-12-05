import fs from "fs";
import path from "path";
import matter from "gray-matter";

const EDUKASI_DIR = path.join(process.cwd(), "content/edukasi");

export interface EdukasiMeta {
  slug: string;
  title: string;
  persona: string;
  summary: string;
  updatedAt: string;
}

export interface EdukasiArticle extends EdukasiMeta {
  content: string;
}

export function getAllEdukasiArticles(): EdukasiMeta[] {
  if (!fs.existsSync(EDUKASI_DIR)) return [];
  const files = fs.readdirSync(EDUKASI_DIR).filter((f) => f.endsWith(".mdx"));

  return files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(EDUKASI_DIR, filename), "utf8");
    const { data } = matter(raw);
    return {
      slug,
      title: String(data.title || slug),
      persona: String(data.persona || "Dasar KPR"),
      summary: String(data.summary || ""),
      updatedAt: String(data.updatedAt || ""),
    };
  });
}

export function getEdukasiArticleBySlug(slug: string): EdukasiArticle | null {
  const fullPath = path.join(EDUKASI_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title || slug),
    persona: String(data.persona || "Dasar KPR"),
    summary: String(data.summary || ""),
    updatedAt: String(data.updatedAt || ""),
    content,
  };
}
