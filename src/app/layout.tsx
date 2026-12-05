import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { CrmSection } from "@/components/ui/CrmSection";
import { Footer } from "@/components/ui/Footer";
import { kprConfig } from "@/lib/kpr/config";

export const metadata: Metadata = {
  title: {
    default: `${kprConfig.brand.name}, Simulasi KPR Gen Z | ${kprConfig.brand.projectName}`,
    template: `%s | ${kprConfig.brand.name}`,
  },
  description:
    "Aku Martha, teman hitung-hitunganmu. Cek kemampuan KPR Bumi Amartha tipe 50 (Rp 497 juta) atau rumah incaranmu secara jujur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <CrmSection />
        <Footer />
      </body>
    </html>
  );
}
