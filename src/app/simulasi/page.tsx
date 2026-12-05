import { Suspense } from "react";
import type { Metadata } from "next";
import { SimulasiWizard } from "@/components/wizard/SimulasiWizard";

export const metadata: Metadata = {
  title: "Simulasi KPR 3 Langkah",
  description:
    "Hitung cicilan KPR, DSR, dan kelayakan beli Rumah Madyopuro Rp 497 juta secara jujur dalam 2 menit.",
};

export default function SimulasiPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
          Menyiapkan kalkulator simulasi...
        </div>
      }
    >
      <SimulasiWizard />
    </Suspense>
  );
}
