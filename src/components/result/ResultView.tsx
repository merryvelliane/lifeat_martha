"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  KprCalculationInput,
  KprCalculationResult,
} from "@/lib/kpr/calculator";
import { PersonaCode } from "@/lib/kpr/config";
import { buildWhatsAppUrl } from "@/lib/kpr/wa-template";
import { ResultLayak } from "./ResultLayak";
import { ResultMepet } from "./ResultMepet";
import { ResultBelumLayak } from "./ResultBelumLayak";
import { trackEvent } from "@/lib/analytics";

interface StoredSimulation {
  input: KprCalculationInput & {
    personaCode: PersonaCode;
    fullName?: string;
  };
  result: KprCalculationResult;
  waUrl: string;
  incomeBracket: string;
  storageMode?: string;
}

export function ResultView() {
  const [data, setData] = useState<StoredSimulation | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("kpr_last_simulation");
      if (raw) {
        const parsed = JSON.parse(raw) as StoredSimulation;
        setData(parsed);
        trackEvent("result_shown", {
          hasil: parsed.result.resultCategory,
          income_bracket: parsed.incomeBracket,
          persona: parsed.input.personaCode,
        });
      }
    } catch {
      setData(null);
    } finally {
      setLoaded(true);
    }
  }, []);

  const handleApplyScenario = (
    nextInput: KprCalculationInput,
    nextResult: KprCalculationResult
  ) => {
    if (!data) return;
    const nextWaUrl = buildWhatsAppUrl(
      nextResult,
      data.input.personaCode,
      data.input.fullName
    );
    const updated: StoredSimulation = {
      ...data,
      input: {
        ...data.input,
        ...nextInput,
      },
      result: nextResult,
      waUrl: nextWaUrl,
    };
    setData(updated);
    sessionStorage.setItem("kpr_last_simulation", JSON.stringify(updated));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!loaded) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
        Memuat hasil simulasimu...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">
          Belum ada data simulasi
        </h1>
        <p className="text-sm text-slate-600">
          Isi 3 langkah singkat dulu supaya kami bisa menghitung cicilan dan DSR-mu secara
          jujur.
        </p>
        <Link
          href="/simulasi"
          className="min-h-[44px] inline-flex items-center gap-2 bg-pink-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-pink-700"
        >
          Mulai Simulasi Sekarang <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {data.result.resultCategory === "layak" && (
        <ResultLayak result={data.result} waUrl={data.waUrl} />
      )}
      {data.result.resultCategory === "mepet" && (
        <ResultMepet
          input={data.input}
          result={data.result}
          waUrl={data.waUrl}
          onApplyScenario={handleApplyScenario}
        />
      )}
      {data.result.resultCategory === "belum_layak" && (
        <ResultBelumLayak
          result={data.result}
          personaCode={data.input.personaCode}
          waUrl={data.waUrl}
        />
      )}
    </div>
  );
}
