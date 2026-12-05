"use client";

interface RupiahInputProps {
  id: string;
  label: string;
  value: number;
  onChange: (val: number) => void;
  helperText?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
}

function formatNumberWithDots(num: number): string {
  if (!num && num !== 0) return "";
  return num.toLocaleString("id-ID");
}

export function RupiahInput({
  id,
  label,
  value,
  onChange,
  helperText,
  error,
  required,
  placeholder = "0",
}: RupiahInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^\d]/g, "");
    const parsed = raw ? parseInt(raw, 10) : 0;
    onChange(parsed);
  };

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-800">
        {label} {required && <span className="text-rose-600">*</span>}
      </label>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
          Rp
        </span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          value={value === 0 ? "" : formatNumberWithDots(value)}
          onChange={handleChange}
          placeholder={placeholder}
          className={`w-full rounded-xl border pl-10 pr-4 py-3 text-base font-medium bg-white outline-none transition-all ${
            error
              ? "border-rose-400 focus:ring-2 focus:ring-rose-200"
              : "border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          }`}
        />
      </div>
      {error ? (
        <p className="text-xs text-rose-600 font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-slate-500">{helperText}</p>
      ) : null}
    </div>
  );
}
