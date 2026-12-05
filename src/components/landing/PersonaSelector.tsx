"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PersonaCode } from "@/lib/kpr/config";
import { trackEvent } from "@/lib/analytics";

const PERSONAS: {
  code: PersonaCode;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
}[] = [
  {
    code: "single_berjuang",
    title: "Si Single Berjuang",
    subtitle: "Satu gaji, satu mimpi punya rumah.",
    desc: "Gaji tunggal Rp 5 sampai 7 juta. Kita hitung jujur posisimu hari ini dan susun rencana nabung yang masuk akal.",
    image: "/images/persona-single.jpg",
  },
  {
    code: "duo_dual_income",
    title: "Duo Dual-Income",
    subtitle: "Berdua, penghasilan digabung.",
    desc: "Penghasilan gabungan Rp 9 sampai 12 juta+. Cek cicilan gabungan dan lihat skenario teraman sebelum survei.",
    image: "/images/persona-duo.jpg",
  },
  {
    code: "dibantu_ortu",
    title: "Dibantu Orang Tua",
    subtitle: "DP dibantu keluarga.",
    desc: "Ada dukungan DP atau penjamin dari keluarga. Atur DP fleksibel dan hitung biaya awal di luar DP dengan jelas.",
    image: "/images/persona-ortu.jpg",
  },
];

export function PersonaSelector() {
  const [selected, setSelected] = useState<PersonaCode>("single_berjuang");

  useEffect(() => {
    trackEvent("landing_view", { page: "home" });
  }, []);

  const current = PERSONAS.find((p) => p.code === selected) || PERSONAS[0];

  const handleSelect = (code: PersonaCode) => {
    setSelected(code);
    trackEvent("persona_selected", { persona: code });
  };

  return (
    <div className="grid gap-6 md:grid-cols-12 items-stretch">
      <div className="md:col-span-5 flex flex-col gap-3" role="radiogroup" aria-label="Pilih profil finansial">
        {PERSONAS.map((p) => {
          const active = p.code === selected;
          return (
            <button
              key={p.code}
              type="button"
              onClick={() => handleSelect(p.code)}
              className={`text-left min-h-[44px] rounded-xl border-2 p-4 transition-colors bg-white ${
                active
                  ? "border-pink-600"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <span className="block font-bold text-base text-slate-900">
                {p.title}
              </span>
              <span className="block text-sm text-slate-600 mt-0.5">
                {p.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      <div className="md:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between">
        <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
          <img
            src={current.image}
            alt={`Ilustrasi ${current.title}`}
            width={800}
            height={600}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-bold text-base text-slate-900">{current.title}</p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {current.desc}
            </p>
          </div>
          <Link
            href={`/simulasi?persona=${current.code}`}
            className="shrink-0 min-h-[44px] inline-flex items-center justify-center bg-pink-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-pink-700 transition-colors"
          >
            Mulai hitung
          </Link>
        </div>
      </div>
    </div>
  );
}
