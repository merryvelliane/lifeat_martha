import type { Metadata } from "next";
import { ResultView } from "@/components/result/ResultView";

export const metadata: Metadata = {
  title: "Hasil Simulasi KPR",
  description: "Hasil evaluasi jujur kelayakan KPR kamu untuk Rumah Madyopuro Rp 497 juta.",
};

export default function HasilPage() {
  return <ResultView />;
}
