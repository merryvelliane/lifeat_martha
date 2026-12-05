"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/edukasi", label: "Artikel Pilihan" },
  { href: "/rumah-madyopuro", label: "Bumi Amartha" },
  { href: "/flpp-vs-komersial", label: "FLPP vs Komersial" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-extrabold text-lg text-slate-900 tracking-tight min-h-[44px]"
        >
          <img
            src="/images/martha-avatar.jpg"
            alt="Karakter Martha"
            width={36}
            height={36}
            className="w-9 h-9 rounded-full object-cover border border-slate-200"
          />
          <span>Martha</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-pink-600 transition-colors min-h-[44px] inline-flex items-center"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/simulasi"
            className="bg-pink-600 text-white px-4 py-2.5 rounded-xl font-bold hover:bg-pink-700 transition-colors min-h-[44px] inline-flex items-center"
          >
            Cek kemampuanku
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
          aria-label="Buka menu navigasi"
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center min-h-[44px] text-sm font-medium text-slate-700 hover:text-pink-600"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/simulasi"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center min-h-[44px] bg-pink-600 text-white py-2.5 rounded-xl text-sm font-bold"
          >
            Cek kemampuanku
          </Link>
        </div>
      )}
    </header>
  );
}
